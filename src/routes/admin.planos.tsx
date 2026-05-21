import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { formatBRL } from "@/lib/format";

export const Route = createFileRoute("/admin/planos")({
  component: AdminPlanos,
});

type Plan = {
  id: string;
  slug: string;
  nome: string;
  preco_mensal: number;
  modulos_incluidos: string[];
  limites: Record<string, number>;
  ativo: boolean;
};

function AdminPlanos() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("plans").select("*").order("preco_mensal");
      setPlans((data as unknown as Plan[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight">Planos</h1>
      <p className="mt-1 text-sm text-muted-foreground">Catálogo de planos da plataforma.</p>

      {loading ? (
        <div className="mt-10 text-center text-sm text-muted-foreground">Carregando…</div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{p.nome}</h2>
                <Badge variant={p.ativo ? "default" : "secondary"}>{p.ativo ? "Ativo" : "Inativo"}</Badge>
              </div>
              <p className="mt-2 text-3xl font-bold text-primary">
                {formatBRL(p.preco_mensal)}
                <span className="text-sm font-normal text-muted-foreground">/mês</span>
              </p>
              <div className="mt-4 space-y-1 text-sm">
                {Object.entries(p.limites ?? {}).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-muted-foreground">
                    <span className="capitalize">{k}</span>
                    <span className="font-medium text-foreground">{String(v)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">Módulos</p>
                <div className="flex flex-wrap gap-1">
                  {(p.modulos_incluidos ?? []).map((m) => (
                    <span key={m} className="rounded bg-muted px-2 py-0.5 text-xs">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}