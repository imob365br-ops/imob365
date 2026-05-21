import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, LayoutDashboard, Heart, Bookmark, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initials(nome: string | null | undefined, email: string | null | undefined) {
  const base = (nome && nome.trim()) || (email ?? "");
  if (!base) return "U";
  const parts = base.split(/[\s@.]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "U";
}

export function HeaderUserMenu() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link to="/login">
          <Button variant="ghost" size="sm">Entrar</Button>
        </Link>
        <Link to="/signup">
          <Button size="sm">Anunciar imóvel</Button>
        </Link>
      </div>
    );
  }

  const nome = profile?.nome ?? user.email ?? "Usuário";
  const avatar = profile?.avatar_url ?? (user.user_metadata as any)?.avatar_url ?? null;

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  return (
    <div className="flex items-center gap-2">
      <Link to="/app">
        <Button size="sm">Anunciar imóvel</Button>
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-full border border-border bg-card px-2 py-1 transition hover:bg-muted">
            <Avatar className="h-7 w-7">
              {avatar && <AvatarImage src={avatar} alt={nome} />}
              <AvatarFallback className="text-xs">{initials(profile?.nome, user.email)}</AvatarFallback>
            </Avatar>
            <span className="hidden max-w-[140px] truncate text-sm font-medium md:inline">{nome}</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col">
            <span className="truncate text-sm font-medium">{nome}</span>
            <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/app" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" /> Painel
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/conta" className="flex items-center gap-2">
              <User className="h-4 w-4" /> Minha conta
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/conta/favoritos" className="flex items-center gap-2">
              <Heart className="h-4 w-4" /> Meus favoritos
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/conta/buscas" className="flex items-center gap-2">
              <Bookmark className="h-4 w-4" /> Minhas buscas
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 text-destructive focus:text-destructive">
            <LogOut className="h-4 w-4" /> Sair
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}