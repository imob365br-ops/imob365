import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package, Lock, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/configuracoes/modulos")({
  component: Modulos,
});

type Module = {
  slug: string;
  nome: string;
  descricao: string | null;
  versao: string;
  core: boolean;
  requires_plan: string | null;
  depends_on: string[];
};

function Modulos() {
  const { tenantId, isAdmin } = useAuth();
  const [modules, setModules] = useState<Module[]>([]);
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [planoModulos, setPlanoModulos] = useState<string[]>([]);
  const [planoSlug, setPlanoSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    if (!tenantId) return;
    setLoading(true);
    const [{ data: mods }, { data: tm }, { data: tenant }] = await Promise.all([
      supabase.from("modules").select("*").order("nome"),
      supabase.from("tenant_modules").select("module_slug,enabled").eq("tenant_id", tenantId),
      supabase.from("tenants").select("plano_slug").eq("id", tenantId).maybeSingle(),
    ]);
    setModules((mods as Module[]) ?? []);
    setEnabled(Object.fromEntries((tm ?? []).map((t: any) => [t.module_slug, t.enabled])));
    setPlanoSlug(tenant?.plano_slug ?? null);
    if (tenant?.plano_slug) {
      const { data: plano } = await supabase.from("plans").select("modulos_incluidos").eq("slug", tenant.plano_slug).maybeSingle();
      setPlanoModulos((plano?.modulos_incluidos as string[]) ?? []);
    }
    setLoading(false);
  }
  useEffect(() => { load(); }, [tenantId]);

  async function toggle(slug: string, value: boolean) {
    if (!tenantId) return;
    setEnabled((e) => ({ ...e, [slug]: value }));
    const { error } = await supabase.from("tenant_modules").upsert({
      tenant_id: tenantId,
      module_slug: slug,
      enabled: value,
    }, { onConflict: "tenant_id,module_slug" });
    if (error) {
      toast.error(error.message);
      load();
    }
  }

  if (loading) return <div className="text-sm text-muted-foreground">Carregando…</div>;

  return (
    <div className="max-w-4xl space-y-4">
      <div className="rounded-xl border border-border bg-muted/30 p-4 text-xs text-muted-foreground">
        Plano atual: <span className="font-medium text-foreground">{planoSlug ?? "—"}</span> · {planoModulos.length} módulos inclusos.
        Para mudar de plano, fale com o super-admin.
      </div>

      <div className="grid gap-3">
        {modules.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border p-10 text-center">
            <Package className="h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">Nenhum módulo cadastrado.</p>
          </div>
        )}
        {modules.map((m) => {
          const included = m.core || planoModulos.includes(m.slug);
          const isOn = enabled[m.slug] ?? m.core;
          const canToggle = isAdmin && included && !m.core;
          return (
            <div key={m.slug} className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{m.nome}</h3>
                  <Badge variant="outline" className="text-[10px]">v{m.versao}</Badge>
                  {m.core && <Badge className="text-[10px]"><Check className="mr-1 h-3 w-3" />Core</Badge>}
                  {!included && (
                    <Badge variant="secondary" className="text-[10px]">
                      <Lock className="mr-1 h-3 w-3" />
                      Requer plano {m.requires_plan ?? "superior"}
                    </Badge>
                  )}
                </div>
                {m.descricao && <p className="mt-1 text-sm text-muted-foreground">{m.descricao}</p>}
                {m.depends_on?.length > 0 && (
                  <p className="mt-2 text-xs text-muted-foreground">Depende de: {m.depends_on.join(", ")}</p>
                )}
              </div>
              <div className="pt-1">
                <Switch checked={isOn} disabled={!canToggle} onCheckedChange={(v) => toggle(m.slug, v)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}