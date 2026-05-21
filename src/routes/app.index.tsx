import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Building2, Users, FileText, Banknote, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { formatBRL } from "@/lib/format";

export const Route = createFileRoute("/app/")({
  component: AppDashboard,
});

type KPIs = {
  imoveisAtivos: number;
  leadsFunil: number;
  contratosAbertos: number;
  recebimentosMes: number;
};

type LeadRow = {
  id: string;
  nome: string;
  status: string;
  created_at: string;
};

function AppDashboard() {
  const { tenantId } = useAuth();
  const [k, setK] = useState<KPIs>({ imoveisAtivos: 0, leadsFunil: 0, contratosAbertos: 0, recebimentosMes: 0 });
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tenantId) return;
    (async () => {
      setLoading(true);
      const inicioMes = new Date();
      inicioMes.setDate(1);
      inicioMes.setHours(0, 0, 0, 0);

      const [im, lf, ct, lr, recent] = await Promise.all([
        supabase.from("imoveis").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).eq("status", "ativo"),
        supabase.from("leads").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).not("status", "in", "(ganho,perdido)"),
        supabase.from("contratos").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).in("status", ["rascunho", "assinado", "ativo"]),
        supabase.from("lancamentos_financeiros").select("valor").eq("tenant_id", tenantId).eq("tipo", "receita").eq("status", "pago").gte("data_pagamento", inicioMes.toISOString().slice(0, 10)),
        supabase.from("leads").select("id,nome,status,created_at").eq("tenant_id", tenantId).order("created_at", { ascending: false }).limit(5),
      ]);

      const total = (lr.data ?? []).reduce((s: number, r: any) => s + Number(r.valor ?? 0), 0);
      setK({
        imoveisAtivos: im.count ?? 0,
        leadsFunil: lf.count ?? 0,
        contratosAbertos: ct.count ?? 0,
        recebimentosMes: total,
      });
      setLeads((recent.data as LeadRow[]) ?? []);
      setLoading(false);
    })();
  }, [tenantId]);

  const stats = [
    { label: "Imóveis ativos", value: String(k.imoveisAtivos), icon: Building2, to: "/app/imoveis" },
    { label: "Leads no funil", value: String(k.leadsFunil), icon: Users, to: "/app/leads" },
    { label: "Contratos abertos", value: String(k.contratosAbertos), icon: FileText, to: "/app/contratos" },
    { label: "Recebimentos do mês", value: formatBRL(k.recebimentosMes), icon: Banknote, to: "/app/financeiro" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Visão geral da sua imobiliária.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="group rounded-xl border border-border bg-card p-5 transition hover:border-primary/40">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-3 text-2xl font-bold">{loading ? "—" : s.value}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Leads recentes</h2>
            <Link to="/app/leads" className="inline-flex items-center text-xs text-primary hover:underline">
              Ver todos <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-border text-sm">
            {leads.length === 0 && <li className="py-6 text-center text-muted-foreground">Nenhum lead ainda.</li>}
            {leads.map((l) => (
              <li key={l.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{l.nome}</p>
                  <p className="text-xs text-muted-foreground">{new Date(l.created_at).toLocaleString("pt-BR")}</p>
                </div>
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs">{l.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Atalhos rápidos</h2>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <Link to="/app/imoveis/novo" className="rounded-md border border-border px-3 py-2 hover:bg-muted">+ Novo imóvel</Link>
            <Link to="/app/contratos/novo" className="rounded-md border border-border px-3 py-2 hover:bg-muted">+ Novo contrato</Link>
            <Link to="/app/corretores/novo" className="rounded-md border border-border px-3 py-2 hover:bg-muted">+ Novo corretor</Link>
            <Link to="/app/financeiro/novo" className="rounded-md border border-border px-3 py-2 hover:bg-muted">+ Novo lançamento</Link>
          </div>
        </div>
      </div>
    </div>
  );
}