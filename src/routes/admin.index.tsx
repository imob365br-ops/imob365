import { createFileRoute } from "@tanstack/react-router";
import { Building2, Layers, Banknote, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

const stats = [
  { label: "Imobiliárias", value: "0", icon: Building2 },
  { label: "Módulos ativos", value: "12", icon: Layers },
  { label: "Receita do mês", value: "R$ 0", icon: Banknote },
  { label: "Eventos de auditoria", value: "0", icon: ShieldCheck },
];

function AdminOverview() {
  return (
    <div className="p-8">
      <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
        Super-admin
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Plataforma imob365</h1>
      <p className="mt-1 text-sm text-muted-foreground">Controle global de tenants, planos, módulos e integrações.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}