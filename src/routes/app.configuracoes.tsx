import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";

export const Route = createFileRoute("/app/configuracoes")({
  component: ConfiguracoesLayout,
});

const TABS = [
  { to: "/app/configuracoes/imobiliaria", label: "Imobiliária" },
  { to: "/app/configuracoes/branding", label: "Marca & Domínio" },
  { to: "/app/configuracoes/equipe", label: "Equipe" },
  { to: "/app/configuracoes/funis", label: "Funis" },
  { to: "/app/configuracoes/scoring", label: "Lead scoring" },
  { to: "/app/configuracoes/cadencias", label: "Cadências" },
  { to: "/app/configuracoes/modulos", label: "Módulos" },
  { to: "/app/configuracoes/campos", label: "Campos personalizados" },
  { to: "/app/configuracoes/webhooks", label: "Webhooks" },
  { to: "/app/configuracoes/api", label: "API" },
  { to: "/app/configuracoes/notificacoes", label: "Notificações" },
  { to: "/app/configuracoes/importar", label: "Importar" },
  { to: "/app/configuracoes/dominios", label: "Domínios" },
  { to: "/app/configuracoes/golive", label: "Go-live" },
  { to: "/app/configuracoes/seguranca", label: "Segurança" },
  { to: "/app/configuracoes/privacidade", label: "Privacidade (LGPD)" },
];

function ConfiguracoesLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
        <p className="mt-1 text-sm text-muted-foreground">Ajustes da sua imobiliária, equipe e módulos.</p>
      </header>
      <nav className="mb-6 flex gap-1 border-b border-border">
        {TABS.map((t) => {
          const active = path === t.to || (t.to !== "/app/configuracoes" && path.startsWith(t.to));
          return (
            <Link
              key={t.to}
              to={t.to}
              className={`-mb-px border-b-2 px-4 py-2 text-sm transition-colors ${
                active
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
      <Outlet />
    </div>
  );
}