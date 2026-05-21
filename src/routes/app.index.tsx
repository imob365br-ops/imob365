import { createFileRoute } from "@tanstack/react-router";
import { Building2, Users, FileText, Banknote } from "lucide-react";

export const Route = createFileRoute("/app/")({
  component: AppDashboard,
});

const stats = [
  { label: "Imóveis ativos", value: "0", icon: Building2 },
  { label: "Leads no funil", value: "0", icon: Users },
  { label: "Contratos abertos", value: "0", icon: FileText },
  { label: "Recebimentos do mês", value: "R$ 0", icon: Banknote },
];

function AppDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Visão geral da sua imobiliária.</p>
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
      <div className="mt-10 rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
        Próximos módulos: Catálogo, CRM, Corretores e Portais externos.
      </div>
    </div>
  );
}