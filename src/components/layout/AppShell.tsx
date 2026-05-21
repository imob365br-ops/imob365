import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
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
  Workflow,
  CheckSquare,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "@/components/layout/NotificationBell";

type Item = { to: string; label: string; icon: typeof Building2 };

const tenantNav: Item[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/imoveis", label: "Imóveis", icon: Building2 },
  { to: "/app/empreendimentos", label: "Empreendimentos", icon: Building },
  { to: "/app/leads", label: "Leads", icon: Users },
  { to: "/app/tarefas", label: "Tarefas", icon: CheckSquare },
  { to: "/app/visitas", label: "Visitas", icon: Calendar },
  { to: "/app/corretores", label: "Corretores", icon: UserCircle2 },
  { to: "/app/contratos", label: "Jurídico", icon: FileText },
  { to: "/app/locacao", label: "Locação", icon: Home },
  { to: "/app/cartorios", label: "Cartórios", icon: Landmark },
  { to: "/app/financeiro", label: "Financeiro", icon: Banknote },
  { to: "/app/comissoes", label: "Comissões", icon: Wallet },
  { to: "/app/portais", label: "Portais", icon: Globe2 },
  { to: "/app/relatorios", label: "Relatórios", icon: BarChart3 },
  { to: "/app/site", label: "Site público", icon: Globe },
  { to: "/app/configuracoes", label: "Configurações", icon: Settings },
];

const adminNav: Item[] = [
  { to: "/admin", label: "Visão geral", icon: LayoutDashboard },
  { to: "/admin/tenants", label: "Imobiliárias", icon: Building2 },
  { to: "/admin/planos", label: "Planos", icon: Banknote },
  { to: "/admin/modulos", label: "Módulos", icon: Globe2 },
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

  const items = variant === "admin" ? adminNav : tenantNav;
  const current = router.location.pathname;

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4 text-sidebar-foreground md:flex">
        <Link to="/" className="px-2 py-1">
          <Logo className="h-9 w-auto" variant="white" />
        </Link>
        {variant === "admin" && (
          <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
            Super-admin
          </span>
        )}
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {items.map((item) => {
            const active = current === item.to || (item.to !== "/app" && item.to !== "/admin" && current.startsWith(item.to));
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
          {variant === "tenant" && isSuperAdmin && (
            <Link to="/admin" className="mb-2 block rounded-md px-3 py-2 text-xs text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
              Ir para super-admin →
            </Link>
          )}
          {variant === "admin" && (
            <Link to="/app" className="mb-2 block rounded-md px-3 py-2 text-xs text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
              ← Voltar ao app
            </Link>
          )}
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <div className="truncate text-xs text-sidebar-foreground/60">{user.email}</div>
            <NotificationBell />
          </div>
          <Button variant="ghost" size="sm" onClick={signOut} className="w-full justify-start text-sidebar-foreground/80 hover:bg-sidebar-accent/60">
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