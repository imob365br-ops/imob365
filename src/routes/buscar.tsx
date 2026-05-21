import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";

export const Route = createFileRoute("/buscar")({
  head: () => ({
    meta: [
      { title: "Buscar imóveis — imob365" },
      { name: "description", content: "Encontre imóveis à venda e para alugar em todo o Brasil no marketplace imob365." },
      { property: "og:title", content: "Buscar imóveis — imob365" },
      { property: "og:description", content: "Marketplace nacional de imóveis." },
    ],
  }),
  component: Buscar,
});

function Buscar() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/"><Logo /></Link>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Entrar</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-3xl font-bold tracking-tight">Buscar imóveis</h1>
        <p className="mt-3 text-muted-foreground">O catálogo público estará disponível em breve. As imobiliárias já podem cadastrar seus imóveis.</p>
      </main>
    </div>
  );
}