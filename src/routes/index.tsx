import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Users, Globe2, Layers, ShieldCheck, Zap } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo className="h-10 w-auto" />
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#recursos" className="text-muted-foreground hover:text-foreground">Recursos</a>
            <a href="#modulos" className="text-muted-foreground hover:text-foreground">Módulos</a>
            <Link to="/planos" className="text-muted-foreground hover:text-foreground">Planos</Link>
            <Link to="/buscar" className="text-muted-foreground hover:text-foreground">Buscar imóveis</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login"><Button variant="ghost" size="sm">Entrar</Button></Link>
            <Link to="/signup"><Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">Criar conta</Button></Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-1 bg-[url('/hero-bg.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklab,_var(--primary)_20%,_transparent),_transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <span className="inline-flex items-center rounded-full border border-border/60 bg-card/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            Plataforma all-in-one para imobiliárias brasileiras
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-6xl drop-shadow-sm">
            Todo o seu negócio imobiliário em <span className="text-primary">um só lugar</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80 drop-shadow-sm">
            Catálogo público, CRM, gestão de corretores, jurídico, financeiro e integração nativa com OLX, VivaReal e ZAP — totalmente modular, white-label e pronto para hospedar na sua infraestrutura.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/signup">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Começar grátis
              </Button>
            </Link>
            <Link to="/buscar">
              <Button size="lg" variant="outline" className="bg-background/60 backdrop-blur-sm">Explorar marketplace</Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="recursos" className="border-t border-border bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="modulos" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Módulos plugáveis</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Ative apenas o que sua imobiliária precisa. Cada módulo é independente, com configurações próprias no painel administrativo — estilo WordPress.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <div key={m} className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium">
              {m}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div>
            <Logo className="h-10 w-auto brightness-0 invert" />
            <p className="mt-2 text-sm opacity-70">© {new Date().getFullYear()} imob365. Todos os direitos reservados.</p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm opacity-80">
            <Link to="/planos">Planos</Link>
            <a href="#modulos">Módulos</a>
            <Link to="/login">Entrar</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

const features = [
  { icon: Building2, title: "Catálogo nacional", desc: "Marketplace público com busca, filtros e SEO em cada imóvel, imobiliária e corretor." },
  { icon: Users, title: "CRM + corretores", desc: "Funil de leads, distribuição round-robin e gestão completa da sua equipe." },
  { icon: Globe2, title: "Portais integrados", desc: "Feed VRSync nativo: VivaReal, ZAP, Wimoveis e OLX num clique." },
  { icon: Layers, title: "Modular", desc: "Ative jurídico, financeiro, CMS, white-label e webhooks conforme cresce." },
  { icon: ShieldCheck, title: "Seguro por padrão", desc: "Multi-tenant com RLS, OWASP Top 10, LGPD e auditoria append-only." },
  { icon: Zap, title: "Pronto para sua VPS", desc: "Arquitetura portável — migre para sua Hostinger KVM quando quiser." },
];

const modules = [
  "Core / RBAC",
  "Catálogo",
  "CRM de leads",
  "Corretores",
  "Portais externos",
  "CMS",
  "Campos customizados",
  "Jurídico",
  "Financeiro",
  "White-label",
  "Webhooks",
  "Cartórios (em breve)",
];