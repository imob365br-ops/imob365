import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const inputSchema = z.object({
  periodoDias: z.number().int().min(7).max(365).default(30),
});

export type RelatoriosData = {
  kpis: {
    imoveis_ativos: number;
    imoveis_publicados: number;
    valor_estoque: number;
    leads_total: number;
    leads_novos: number;
    leads_ganhos: number;
    leads_perdidos: number;
    contratos_abertos: number;
    receita_mes: number;
    despesa_mes: number;
    pendente_total: number;
  };
  funil: { status: string; count: number }[];
  leads_por_dia: { data: string; novos: number }[];
  financeiro_por_mes: { mes: string; entradas: number; saidas: number }[];
  ranking_corretores: { corretor: string; leads: number; ganhos: number }[];
  imoveis_por_tipo: { tipo: string; count: number }[];
};

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function isoDay(d: Date) {
  return d.toISOString().slice(0, 10);
}

function ymKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export const getRelatorios = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => inputSchema.parse(input ?? {}))
  .handler(async ({ data, context }): Promise<RelatoriosData> => {
    const { supabase, userId } = context;

    const { data: profile } = await supabase
      .from("profiles")
      .select("tenant_id")
      .eq("id", userId)
      .maybeSingle();
    const tenantId = profile?.tenant_id;
    if (!tenantId) {
      throw new Error("Usuário sem imobiliária vinculada");
    }

    const now = new Date();
    const since = startOfDay(new Date(now.getTime() - data.periodoDias * 24 * 3600 * 1000));
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [imoveisRes, leadsRes, contratosRes, lancRes, corretoresRes] = await Promise.all([
      supabase
        .from("imoveis")
        .select("id,status,publicado,preco,tipo,created_at")
        .eq("tenant_id", tenantId),
      supabase
        .from("leads")
        .select("id,status,corretor_id,created_at")
        .eq("tenant_id", tenantId)
        .gte("created_at", since.toISOString()),
      supabase
        .from("contratos")
        .select("id,status,valor,tipo,created_at")
        .eq("tenant_id", tenantId),
      supabase
        .from("lancamentos_financeiros")
        .select("id,tipo,valor,status,data_vencimento,data_pagamento")
        .eq("tenant_id", tenantId)
        .gte("data_vencimento", isoDay(sixMonthsAgo)),
      supabase
        .from("corretores")
        .select("id,nome,ativo")
        .eq("tenant_id", tenantId),
    ]);

    const imoveis = imoveisRes.data ?? [];
    const leads = leadsRes.data ?? [];
    const contratos = contratosRes.data ?? [];
    const lanc = lancRes.data ?? [];
    const corretores = corretoresRes.data ?? [];

    // KPIs imóveis
    const imoveis_ativos = imoveis.filter((i) => i.status === "ativo").length;
    const imoveis_publicados = imoveis.filter((i) => i.publicado && i.status === "ativo").length;
    const valor_estoque = imoveis
      .filter((i) => i.status === "ativo")
      .reduce((s, i) => s + Number(i.preco ?? 0), 0);

    // Leads
    const leads_total = leads.length;
    const leads_novos = leads.filter((l) => l.status === "novo").length;
    const leads_ganhos = leads.filter((l) => l.status === "ganho").length;
    const leads_perdidos = leads.filter((l) => l.status === "perdido").length;

    // Contratos
    const contratos_abertos = contratos.filter((c) =>
      ["rascunho", "em_negociacao", "assinado", "ativo"].includes(c.status as string),
    ).length;

    // Financeiro mês atual
    const isThisMonth = (iso: string | null) =>
      iso ? new Date(iso) >= firstOfMonth && new Date(iso) <= now : false;
    const receita_mes = lanc
      .filter((l) => l.tipo === "receita" && l.status === "pago" && isThisMonth(l.data_pagamento))
      .reduce((s, l) => s + Number(l.valor ?? 0), 0);
    const despesa_mes = lanc
      .filter((l) => l.tipo === "despesa" && l.status === "pago" && isThisMonth(l.data_pagamento))
      .reduce((s, l) => s + Number(l.valor ?? 0), 0);
    const pendente_total = lanc
      .filter((l) => l.status === "pendente")
      .reduce((s, l) => s + Number(l.valor ?? 0), 0);

    // Funil
    const funilMap = new Map<string, number>();
    for (const l of leads) funilMap.set(l.status as string, (funilMap.get(l.status as string) ?? 0) + 1);
    const funil = Array.from(funilMap.entries()).map(([status, count]) => ({ status, count }));

    // Leads por dia (últimos N dias)
    const dayMap = new Map<string, number>();
    for (let i = data.periodoDias - 1; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 3600 * 1000);
      dayMap.set(isoDay(d), 0);
    }
    for (const l of leads) {
      const k = isoDay(new Date(l.created_at as string));
      if (dayMap.has(k)) dayMap.set(k, (dayMap.get(k) ?? 0) + 1);
    }
    const leads_por_dia = Array.from(dayMap.entries()).map(([data, novos]) => ({ data, novos }));

    // Financeiro últimos 6 meses
    const monthMap = new Map<string, { entradas: number; saidas: number }>();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthMap.set(ymKey(d), { entradas: 0, saidas: 0 });
    }
    for (const l of lanc) {
      const ref = l.data_pagamento ?? l.data_vencimento;
      if (!ref) continue;
      const k = ymKey(new Date(ref as string));
      const bucket = monthMap.get(k);
      if (!bucket) continue;
      if (l.tipo === "receita") bucket.entradas += Number(l.valor ?? 0);
      else if (l.tipo === "despesa") bucket.saidas += Number(l.valor ?? 0);
    }
    const financeiro_por_mes = Array.from(monthMap.entries()).map(([mes, v]) => ({
      mes,
      entradas: v.entradas,
      saidas: v.saidas,
    }));

    // Ranking corretores
    const corretorNome = new Map(corretores.map((c) => [c.id, c.nome]));
    const corretorLeads = new Map<string, { leads: number; ganhos: number }>();
    for (const l of leads) {
      if (!l.corretor_id) continue;
      const b = corretorLeads.get(l.corretor_id) ?? { leads: 0, ganhos: 0 };
      b.leads += 1;
      if (l.status === "ganho") b.ganhos += 1;
      corretorLeads.set(l.corretor_id, b);
    }
    const ranking_corretores = Array.from(corretorLeads.entries())
      .map(([id, v]) => ({
        corretor: corretorNome.get(id) ?? "—",
        leads: v.leads,
        ganhos: v.ganhos,
      }))
      .sort((a, b) => b.leads - a.leads)
      .slice(0, 5);

    // Imóveis por tipo (ativos)
    const tipoMap = new Map<string, number>();
    for (const i of imoveis.filter((x) => x.status === "ativo")) {
      tipoMap.set(i.tipo as string, (tipoMap.get(i.tipo as string) ?? 0) + 1);
    }
    const imoveis_por_tipo = Array.from(tipoMap.entries())
      .map(([tipo, count]) => ({ tipo, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    return {
      kpis: {
        imoveis_ativos,
        imoveis_publicados,
        valor_estoque,
        leads_total,
        leads_novos,
        leads_ganhos,
        leads_perdidos,
        contratos_abertos,
        receita_mes,
        despesa_mes,
        pendente_total,
      },
      funil,
      leads_por_dia,
      financeiro_por_mes,
      ranking_corretores,
      imoveis_por_tipo,
    };
  });