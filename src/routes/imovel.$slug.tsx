import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bed, Bath, Car, Maximize2, MapPin, Home } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";
import { formatBRL, FINALIDADE_LABEL, TIPO_LABEL } from "@/lib/format";

export const Route = createFileRoute("/imovel/$slug")({
  component: ImovelDetail,
});

type Imovel = {
  id: string;
  titulo: string;
  descricao: string | null;
  finalidade: string;
  tipo: string;
  preco: number;
  condominio: number | null;
  iptu: number | null;
  area_total: number | null;
  area_util: number | null;
  quartos: number | null;
  suites: number | null;
  banheiros: number | null;
  vagas: number | null;
  endereco_logradouro: string | null;
  endereco_numero: string | null;
  endereco_bairro: string | null;
  endereco_cidade: string | null;
  endereco_uf: string | null;
  mostrar_endereco_publico: boolean;
  tenant_id: string;
};

function ImovelDetail() {
  const { slug } = Route.useParams();
  const [imovel, setImovel] = useState<Imovel | null>(null);
  const [fotos, setFotos] = useState<{ storage_path: string; capa: boolean }[]>([]);
  const [tenantNome, setTenantNome] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("imoveis")
        .select("*")
        .eq("slug", slug)
        .eq("publicado", true)
        .eq("status", "ativo")
        .maybeSingle();
      if (!data) { setLoading(false); return; }
      setImovel(data as unknown as Imovel);
      const [{ data: fotosData }, { data: tenant }] = await Promise.all([
        supabase.from("imovel_fotos").select("storage_path,capa").eq("imovel_id", data.id).order("capa", { ascending: false }).order("ordem"),
        supabase.from("tenants").select("nome").eq("id", data.tenant_id).maybeSingle(),
      ]);
      setFotos(fotosData ?? []);
      setTenantNome(tenant?.nome ?? "");
      setLoading(false);
    })();
  }, [slug]);

  function publicUrl(path: string) {
    return supabase.storage.from("imovel-fotos").getPublicUrl(path).data.publicUrl;
  }

  if (loading) return <div className="p-10 text-center text-sm text-muted-foreground">Carregando…</div>;
  if (!imovel) return (
    <div className="p-16 text-center">
      <h1 className="text-2xl font-bold">Imóvel não encontrado</h1>
      <Link to="/buscar" className="mt-4 inline-block text-primary hover:underline">Voltar para a busca</Link>
    </div>
  );

  const enderecoLinha = [
    imovel.mostrar_endereco_publico ? `${imovel.endereco_logradouro ?? ""}${imovel.endereco_numero ? ", " + imovel.endereco_numero : ""}` : null,
    imovel.endereco_bairro,
    [imovel.endereco_cidade, imovel.endereco_uf].filter(Boolean).join("/"),
  ].filter(Boolean).join(" · ");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/"><Logo /></Link>
          <Link to="/buscar" className="text-sm text-muted-foreground hover:text-foreground">Buscar imóveis</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        {fotos.length > 0 && (
          <div className="mb-8 grid gap-2 overflow-hidden rounded-xl md:grid-cols-4 md:grid-rows-2">
            <img src={publicUrl(fotos[0].storage_path)} alt="" className="h-72 w-full object-cover md:col-span-2 md:row-span-2 md:h-full" />
            {fotos.slice(1, 5).map((f, i) => (
              <img key={i} src={publicUrl(f.storage_path)} alt="" className="h-36 w-full object-cover" />
            ))}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {FINALIDADE_LABEL[imovel.finalidade]}
              </span>
              <span>{TIPO_LABEL[imovel.tipo]}</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{imovel.titulo}</h1>
            {enderecoLinha && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" /> {enderecoLinha}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-4 text-sm">
              {imovel.quartos != null && <Spec icon={Bed} label={`${imovel.quartos} quartos`} />}
              {imovel.banheiros != null && <Spec icon={Bath} label={`${imovel.banheiros} banheiros`} />}
              {imovel.vagas != null && <Spec icon={Car} label={`${imovel.vagas} vagas`} />}
              {imovel.area_util != null && <Spec icon={Maximize2} label={`${imovel.area_util} m² úteis`} />}
              {imovel.area_total != null && <Spec icon={Home} label={`${imovel.area_total} m² totais`} />}
            </div>

            {imovel.descricao && (
              <div className="prose prose-sm mt-8 max-w-none whitespace-pre-wrap text-foreground/90">
                {imovel.descricao}
              </div>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">{FINALIDADE_LABEL[imovel.finalidade]} por</p>
            <p className="mt-1 text-3xl font-bold text-primary">{formatBRL(imovel.preco)}</p>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {imovel.condominio != null && <li>Condomínio: {formatBRL(imovel.condominio)}</li>}
              {imovel.iptu != null && <li>IPTU: {formatBRL(imovel.iptu)}</li>}
            </ul>
            <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              Anunciado por <span className="font-medium text-foreground">{tenantNome}</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function Spec({ icon: Icon, label }: { icon: typeof Bed; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-foreground/80">
      <Icon className="h-4 w-4 text-primary" /> {label}
    </div>
  );
}