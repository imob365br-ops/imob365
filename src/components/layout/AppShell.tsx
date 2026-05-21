import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getUnreadTotal } from "@/lib/chat.functions";
import { useChatRealtime } from "@/hooks/useChatRealtime";
import {
  Building2,
  Users,
  UserCircle2,
  FileText,
  Banknote,
  Wallet,
  Globe2,
  Settings,
  Mail,
  LayoutDashboard,
  ShieldCheck,
  BarChart3,
  Globe,
  Calendar,
  Landmark,
  Building,
  Home,
  CheckSquare,
  LogOut,
  Scale,
  Megaphone,
  FileSignature,
  Link2,
  Flag,
  Gauge,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "@/components/layout/NotificationBell";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

type Item = { to: string; label: string; icon: typeof Building2 };
type Module = { id: string; label: string; icon: typeof Building2; items: Item[] };

const tenantModules: Module[] = [
  {
    id: "imobiliario",
    label: "Imobiliário",
    icon: Building,
    items: [
      { to: "/app", label: "Painel inicial", icon: LayoutDashboard },
      { to: "/app/imoveis", label: "Imóveis", icon: Building2 },
      { to: "/app/empreendimentos", label: "Empreendimentos", icon: Building },
      { to: "/app/locacao", label: "Locação", icon: Home },
      { to: "/app/leads", label: "Clientes & oportunidades", icon: Users },
      { to: "/app/tarefas", label: "Minhas tarefas", icon: CheckSquare },
      { to: "/app/visitas", label: "Agenda de visitas", icon: Calendar },
      { to: "/app/corretores", label: "Corretores", icon: UserCircle2 },
    ],
  },
  {
    id: "juridico",
    label: "Jurídico",
    icon: Scale,
    items: [
      { to: "/app/contratos", label: "Contratos", icon: FileText },
      { to: "/app/contratos/modelos", label: "Modelos de contrato", icon: FileSignature },
      { to: "/app/cartorios", label: "Cartórios", icon: Landmark },
    ],
  },
  {
    id: "financeiro",
    label: "Financeiro",
    icon: Banknote,
    items: [
      { to: "/app/financeiro", label: "Contas a pagar e receber", icon: Banknote },
      { to: "/app/comissoes", label: "Comissões", icon: Wallet },
      { to: "/app/configuracoes/plano-contas", label: "Plano de contas", icon: FileText },
      { to: "/app/configuracoes/centros-custo", label: "Centros de custo", icon: Building },
    ],
  },
  {
    id: "marketing",
    label: "Marketing & Site",
    icon: Megaphone,
    items: [
      { to: "/app/site", label: "Site da imobiliária", icon: Globe },
      { to: "/app/portais", label: "Anúncios em portais", icon: Globe2 },
      { to: "/app/encurtador", label: "Encurtador & QR Code", icon: Link2 },
      { to: "/app/relatorios", label: "Relatórios", icon: BarChart3 },
    ],
  },
  {
    id: "ajustes",
    label: "Ajustes",
    icon: Settings,
    items: [
      { to: "/app/configuracoes", label: "Configurações gerais", icon: Settings },
      { to: "/app/configuracoes/checklist", label: "Checklist de documentos", icon: CheckSquare },
    ],
  },
];

const adminNav: Item[] = [
  { to: "/admin", label: "Visão geral", icon: LayoutDashboard },
  { to: "/admin/tenants", label: "Imobiliárias", icon: Building2 },
  { to: "/admin/planos", label: "Planos", icon: Banknote },
  { to: "/admin/limites", label: "Limites por plano", icon: Gauge },
  { to: "/admin/modulos", label: "Módulos", icon: Globe2 },
  { to: "/admin/flags", label: "Feature flags", icon: Flag },
  { to: "/admin/integracoes", label: "Integrações", icon: Settings },
  { to: "/admin/emails", label: "E-mails", icon: Mail },
  { to: "/admin/auditoria", label: "Auditoria", icon: ShieldCheck },
];

export function AppShell({ variant }: { variant: "tenant" | "admin" }) {
  const { user, loading, isSuperAdmin } = useAuth();
  const navigate = useNavigate();
  const router = useRouterState();

  useEffect(() => {
    if (!loading && !user) {
      navigate({ to: "/login" });
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!loading && user && variant === "admin" && !isSuperAdmin) {
      navigate({ to: "/app" });
    }
  }, [user, loading, variant, isSuperAdmin, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Carregando...
      </div>
    );
  }

  const current = router.location.pathname;

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  }

  if (variant === "admin") {
    return (
      <AdminLayout
        items={adminNav}
        current={current}
        email={user.email ?? ""}
        onSignOut={signOut}
      />
    );
  }

  // Tenant: top module bar + filtered sidebar
  const activeModule =
    tenantModules.find((m) =>
      m.items.some((it) =>
        it.to === "/app" ? current === "/app" : current === it.to || current.startsWith(it.to + "/"),
      ),
    ) ?? tenantModules[0];

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      {/* TOP MODULE BAR */}
      <header className="sticky top-0 z-30 border-b border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="flex h-14 items-center gap-6 px-4">
          <Link to="/" className="flex items-center">
            <Logo className="h-8 w-auto" variant="white" />
          </Link>
          <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
            {tenantModules.map((m) => {
              const active = m.id === activeModule.id;
              const first = m.items[0];
              return (
                <Link
                  key={m.id}
                  to={first.to}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  }`}
                >
                  <m.icon className="h-4 w-4" />
                  {m.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            {isSuperAdmin && (
              <Link
                to="/admin"
                className="hidden rounded-md border border-sidebar-border px-2.5 py-1 text-xs text-sidebar-foreground/80 hover:bg-sidebar-accent/60 md:inline-block"
              >
                Super-admin
              </Link>
            )}
            <ChatBadge />
            <NotificationBell />
            <ThemeToggle className="text-sidebar-foreground/80 hover:bg-sidebar-accent/60" />
            <div className="hidden truncate text-xs text-sidebar-foreground/70 md:block max-w-[140px]">
              {user.email}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={signOut}
              className="text-sidebar-foreground/80 hover:bg-sidebar-accent/60"
              aria-label="Sair"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* SUBMENU LATERAL DO MÓDULO ATIVO */}
        <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card md:flex">
          <div className="border-b border-border px-4 py-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <activeModule.icon className="h-4 w-4 text-primary" />
              {activeModule.label}
            </div>
          </div>
          <nav className="flex flex-1 flex-col gap-0.5 p-2">
            {activeModule.items.map((item) => {
              const active =
                item.to === "/app"
                  ? current === "/app"
                  : current === item.to || current.startsWith(item.to + "/");
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-primary/10 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                  <span className="flex-1">{item.label}</span>
                  {active && <ChevronRight className="h-3 w-3 text-primary" />}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function AdminLayout({
  items,
  current,
  email,
  onSignOut,
}: {
  items: Item[];
  current: string;
  email: string;
  onSignOut: () => void;
}) {
  // placeholder anchor
  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4 text-sidebar-foreground md:flex">
        <Link to="/" className="px-2 py-1">
          <Logo className="h-9 w-auto" variant="white" />
        </Link>
        <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
          Super-admin
        </span>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {items.map((item) => {
            const active = current === item.to || (item.to !== "/admin" && current.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-4 border-t border-sidebar-border pt-4">
          <Link to="/app" className="mb-2 block rounded-md px-3 py-2 text-xs text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
            ← Voltar ao app
          </Link>
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <div className="truncate text-xs text-sidebar-foreground/60">{email}</div>
            <NotificationBell />
          </div>
          <Button variant="ghost" size="sm" onClick={onSignOut} className="w-full justify-start text-sidebar-foreground/80 hover:bg-sidebar-accent/60">
            <LogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}