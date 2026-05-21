import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ExternalLink, ImagePlus, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { ImovelForm, type ImovelFormData } from "@/components/imoveis/ImovelForm";
import { ImovelHistorico } from "@/components/imoveis/ImovelHistorico";
import { slugify } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/app/imoveis/$id")({
  component: EditarImovel,
});

type Foto = { id: string; storage_path: string; capa: boolean; ordem: number; legenda: string | null };

function EditarImovel() {
  const { id } = Route.useParams();
  const { tenantId } = useAuth();
  const [initial, setInitial] = useState<Partial<ImovelFormData> | null>(null);
  const [slug, setSlug] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [uploading, setUploading] = useState(false);

  async function load() {
    setLoading(true);
    const [{ data: imovel, error }, { data: fotosData }] = await Promise.all([
      supabase.from("imoveis").select("*").eq("id", id).maybeSingle(),
      supabase.from("imovel_fotos").select("*").eq("imovel_id", id).order("ordem").order("created_at"),
    ]);
    if (error || !imovel) {
      toast.error("Imóvel não encontrado");
      setLoading(false);
      return;
    }
    setSlug(imovel.slug);
    setInitial({
      titulo: imovel.titulo,
      slug: imovel.slug,
      codigo_interno: imovel.codigo_interno ?? "",
      descricao: imovel.descricao ?? "",
      finalidade: imovel.finalidade,
      tipo: imovel.tipo,
      status: imovel.status,
      preco: Number(imovel.preco),
      condominio: imovel.condominio,
      iptu: imovel.iptu,
      area_total: imovel.area_total,
      area_util: imovel.area_util,
      quartos: imovel.quartos,
      suites: imovel.suites,
      banheiros: imovel.banheiros,
      vagas: imovel.vagas,
      endereco_cep: imovel.endereco_cep ?? "",
      endereco_logradouro: imovel.endereco_logradouro ?? "",
      endereco_numero: imovel.endereco_numero ?? "",
      endereco_complemento: imovel.endereco_complemento ?? "",
      endereco_bairro: imovel.endereco_bairro ?? "",
      endereco_cidade: imovel.endereco_cidade ?? "",
      endereco_uf: imovel.endereco_uf ?? "",
      mostrar_endereco_publico: imovel.mostrar_endereco_publico,
      aceita_financiamento: imovel.aceita_financiamento,
      aceita_permuta: imovel.aceita_permuta,
      publicado: imovel.publicado,
      corretor_responsavel_id: imovel.corretor_responsavel_id,
      custom_data: (imovel as any).custom_data ?? {},
    });
    setFotos((fotosData as Foto[]) ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [id]);

  async function save(data: ImovelFormData, action: "save" | "publish" | "unpublish" = "save") {
    setSaving(true);
    const newSlug = data.slug || slugify(data.titulo);
    const { error } = await supabase
      .from("imoveis")
      .update({
        ...data,
        finalidade: data.finalidade as "venda" | "aluguel" | "temporada",
        tipo: data.tipo as never,
        status: data.status as never,
        slug: newSlug,
        publicado_em: data.publicado ? new Date().toISOString() : null,
      })
      .eq("id", id);
    setSaving(false);
    if (error) { toast.error("Erro ao salvar: " + error.message); return; }
    setSlug(newSlug);
    toast.success(
      action === "publish" ? "Imóvel publicado no site"
      : action === "unpublish" ? "Imóvel despublicado"
      : "Alterações salvas"
    );
    load();
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length || !tenantId) return;
    setUploading(true);
    let nextOrdem = fotos.length;
    let hasCapa = fotos.some((f) => f.capa);
    for (const file of files) {
      const ext = file.name.split(".").pop() || "jpg";
      const fname = `${crypto.randomUUID()}.${ext}`;
      const path = `${tenantId}/${id}/${fname}`;
      const { error: upErr } = await supabase.storage.from("imovel-fotos").upload(path, file, {
        cacheControl: "3600",
        contentType: file.type,
      });
      if (upErr) { toast.error("Upload falhou: " + upErr.message); continue; }
      const { error: insErr } = await supabase.from("imovel_fotos").insert({
        imovel_id: id,
        tenant_id: tenantId,
        storage_path: path,
        ordem: nextOrdem++,
        capa: !hasCapa,
      });
      if (insErr) toast.error("Erro ao registrar foto: " + insErr.message);
      else hasCapa = true;
    }
    setUploading(false);
    load();
  }

  async function setCapa(fotoId: string) {
    await supabase.from("imovel_fotos").update({ capa: false }).eq("imovel_id", id);
    await supabase.from("imovel_fotos").update({ capa: true }).eq("id", fotoId);
    load();
  }

  async function deleteFoto(foto: Foto) {
    if (!confirm("Remover esta foto?")) return;
    await supabase.storage.from("imovel-fotos").remove([foto.storage_path]);
    await supabase.from("imovel_fotos").delete().eq("id", foto.id);
    load();
  }

  function publicUrl(path: string) {
    return supabase.storage.from("imovel-fotos").getPublicUrl(path).data.publicUrl;
  }

  if (loading || !initial) {
    return <div className="p-8 text-sm text-muted-foreground">Carregando…</div>;
  }

  return (
    <div className="mx-auto max-w-5xl p-8">
      <div className="mb-4 flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/app/imoveis"><ChevronLeft className="mr-1 h-4 w-4" /> Voltar</Link>
        </Button>
        {slug && (
          <Button variant="outline" size="sm" asChild>
            <a href={`/imovel/${slug}`} target="_blank" rel="noreferrer">
              Ver no site <ExternalLink className="ml-1 h-3 w-3" />
            </a>
          </Button>
        )}
      </div>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">{initial.titulo}</h1>

      <section className="mb-8 rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Fotos</h2>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            <ImagePlus className="h-4 w-4" />
            {uploading ? "Enviando…" : "Adicionar fotos"}
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>
        {fotos.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Nenhuma foto enviada ainda.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {fotos.map((f) => (
              <div key={f.id} className="group relative overflow-hidden rounded-lg border border-border">
                <img src={publicUrl(f.storage_path)} alt="" className="aspect-square w-full object-cover" />
                {f.capa && (
                  <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                    Capa
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-black/60 p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button size="sm" variant="ghost" className="text-white" onClick={() => setCapa(f.id)} disabled={f.capa}>
                    <Star className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-white" onClick={() => deleteFoto(f)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <ImovelForm initial={initial} onSubmit={save} submitLabel="Salvar alterações" submitting={saving} mode="edit" />

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Histórico de alterações</h2>
        <ImovelHistorico imovelId={id} />
      </section>
    </div>
  );
}