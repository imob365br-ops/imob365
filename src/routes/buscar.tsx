import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { formatBRL, FINALIDADE_LABEL, TIPO_LABEL } from "@/lib/format";
import { MapPin, Bed, Bath, Maximize2, Car } from "lucide-react";

type SearchParams = {
  q: string;
  finalidade: "todos" | "venda" | "aluguel" | "temporada";
  tipo: string;
  bairro: string;
  quartos: string;
  banheiros: string;
  vagas: string;
  areaMin: string;
  precoMin: string;
  precoMax: string;
};

function str(v: unknown): string {
  return typeof v === "string" ? v : v == null ? "" : String(v);
}

export const Route = createFileRoute("/buscar")({
  validateSearch: (raw: Record<string, unknown>): SearchParams => {
    const fin = str(raw.finalidade);
    return {
      q: str(raw.q),
      finalidade: (["venda", "aluguel", "temporada"].includes(fin) ? fin : "todos") as SearchParams["finalidade"],
      tipo: str(raw.tipo),
      bairro: str(raw.bairro),
      quartos: str(raw.quartos),
      banheiros: str(raw.banheiros),
      vagas: str(raw.vagas),
      areaMin: str(raw.areaMin),
      precoMin: str(raw.precoMin),
      precoMax: str(raw.precoMax),
    };
  },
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
  const sp = Route.useSearch();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(sp.q);
  const [finalidade, setFinalidade] = useState<string>(sp.finalidade);

  useEffect(() => {
    (async () => {
      setLoading(true);
      let q = supabase
        .from("imoveis")
        .select("id,slug,titulo,finalidade,tipo,preco,quartos,banheiros,vagas,area_util,endereco_cidade,endereco_uf,endereco_bairro,imovel_fotos(storage_path,capa,ordem)")
        .eq("publicado", true)
        .eq("status", "ativo")
        .order("updated_at", { ascending: false })
        .limit(120);
      if (finalidade !== "todos") q = q.eq("finalidade", finalidade as "venda" | "aluguel" | "temporada");
      if (sp.tipo) q = q.eq("tipo", sp.tipo as any);
      const quartosN = Number(sp.quartos); if (quartosN > 0) q = q.gte("quartos", quartosN);
      const banheirosN = Number(sp.banheiros); if (banheirosN > 0) q = q.gte("banheiros", banheirosN);
      const vagasN = Number(sp.vagas); if (vagasN > 0) q = q.gte("vagas", vagasN);
      const areaMinN = Number(sp.areaMin); if (areaMinN > 0) q = q.gte("area_util", areaMinN);
      const precoMinN = Number(sp.precoMin); if (precoMinN > 0) q = q.gte("preco", precoMinN);
      const precoMaxN = Number(sp.precoMax); if (precoMaxN > 0) q = q.lte("preco", precoMaxN);
      const { data } = await q;
      const mapped = (data ?? []).map((d: any) => {
        const fotos = (d.imovel_fotos ?? []).slice().sort((a: any, b: any) => (b.capa ? 1 : 0) - (a.capa ? 1 : 0) || a.ordem - b.ordem);
        return { ...d, capa: fotos[0]?.storage_path ?? null };
      });
      setItems(mapped);
      setLoading(false);
    })();
  }, [finalidade, sp.tipo, sp.quartos, sp.banheiros, sp.vagas, sp.areaMin, sp.precoMin, sp.precoMax]);

  function publicUrl(path: string | null) {
    if (!path) return null;
    return supabase.storage.from("imovel-fotos").getPublicUrl(path).data.publicUrl;
  }

  const filtered = items.filter((i) => {
    const term = (search || sp.q || "").toLowerCase();
    const bairroFilter = (sp.bairro || "").toLowerCase();
    if (bairroFilter && !(i.endereco_bairro ?? "").toLowerCase().includes(bairroFilter)) return false;
    if (!term) return true;
    return i.titulo.toLowerCase().includes(term)
      || (i.endereco_cidade ?? "").toLowerCase().includes(term)
      || (i.endereco_bairro ?? "").toLowerCase().includes(term);
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/"><Logo /></Link>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Entrar</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-bold tracking-tight">Buscar imóveis</h1>
        <p className="mt-2 text-sm text-muted-foreground">Catálogo nacional da plataforma imob365.</p>

        <div className="mt-6 flex flex-wrap gap-3 rounded-xl border border-border bg-card p-4">
          <Input
            placeholder="Cidade, bairro ou palavra-chave"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-[260px] flex-1"
          />
          <Select value={finalidade} onValueChange={setFinalidade}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas finalidades</SelectItem>
              <SelectItem value="venda">Venda</SelectItem>
              <SelectItem value="aluguel">Aluguel</SelectItem>
              <SelectItem value="temporada">Temporada</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-8">
          {loading ? (
            <p className="text-center text-sm text-muted-foreground">Carregando…</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-16 text-center text-sm text-muted-foreground">
              Nenhum imóvel publicado encontrado.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((i: any) => (
                <Link key={i.id} to="/imovel/$slug" params={{ slug: i.slug }} className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                    {i.capa ? (
                      <img src={publicUrl(i.capa)!} alt={i.titulo} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Sem foto</div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">{FINALIDADE_LABEL[i.finalidade]}</span>
                      <span className="text-muted-foreground">{TIPO_LABEL[i.tipo]}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-semibold leading-tight">{i.titulo}</h3>
                    {(i.endereco_cidade || i.endereco_bairro) && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {[i.endereco_bairro, i.endereco_cidade && `${i.endereco_cidade}/${i.endereco_uf ?? ""}`].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      {i.quartos != null && <span className="flex items-center gap-1"><Bed className="h-3 w-3" />{i.quartos}</span>}
                      {i.banheiros != null && <span className="flex items-center gap-1"><Bath className="h-3 w-3" />{i.banheiros}</span>}
                      {i.area_util != null && <span className="flex items-center gap-1"><Maximize2 className="h-3 w-3" />{i.area_util} m²</span>}
                    </div>
                    <p className="mt-3 text-lg font-bold text-primary">{formatBRL(i.preco)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}