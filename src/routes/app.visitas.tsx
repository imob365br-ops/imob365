import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Calendar, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/app/visitas")({
  head: () => ({ meta: [{ title: "Visitas — imob365" }] }),
  component: VisitasPage,
});

const STATUS_LABEL: Record<string, string> = {
  agendada: "Agendada",
  confirmada: "Confirmada",
  realizada: "Realizada",
  cancelada: "Cancelada",
  nao_compareceu: "Não compareceu",
};
const STATUS_VARIANT: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  agendada: "secondary",
  confirmada: "default",
  realizada: "default",
  cancelada: "outline",
  nao_compareceu: "destructive",
};

function VisitasPage() {
  const { tenantId } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [imoveis, setImoveis] = useState<any[]>([]);
  const [corretores, setCorretores] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    imovel_id: "",
    corretor_id: "",
    lead_id: "",
    data: "",
    hora: "",
    duracao_min: 30,
    observacoes: "",
  });
  const [showForm, setShowForm] = useState(false);

  async function load() {
    if (!tenantId) return;
    setLoading(true);
    const [{ data: v }, { data: i }, { data: c }, { data: l }] = await Promise.all([
      supabase
        .from("visitas")
        .select("*,imovel:imoveis(id,titulo),corretor:corretores(id,nome),lead:leads(id,nome)")
        .order("data_hora", { ascending: true }),
      supabase.from("imoveis").select("id,titulo").order("titulo"),
      supabase.from("corretores").select("id,nome").eq("ativo", true).order("nome"),
      supabase.from("leads").select("id,nome").order("created_at", { ascending: false }).limit(100),
    ]);
    setItems(v ?? []);
    setImoveis(i ?? []);
    setCorretores(c ?? []);
    setLeads(l ?? []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, [tenantId]);

  async function add() {
    if (!tenantId || !form.imovel_id || !form.data || !form.hora) {
      toast.error("Preencha imóvel, data e hora.");
      return;
    }
    const data_hora = new Date(`${form.data}T${form.hora}:00`).toISOString();
    const { error } = await supabase.from("visitas").insert({
      tenant_id: tenantId,
      imovel_id: form.imovel_id,
      corretor_id: form.corretor_id || null,
      lead_id: form.lead_id || null,
      data_hora,
      duracao_min: Number(form.duracao_min) || 30,
      observacoes: form.observacoes || null,
    });
    if (error) return toast.error(error.message);
    toast.success("Visita agendada");
    setShowForm(false);
    setForm({ imovel_id: "", corretor_id: "", lead_id: "", data: "", hora: "", duracao_min: 30, observacoes: "" });
    load();
  }

  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from("visitas").update({ status: status as any }).eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Excluir visita?")) return;
    await supabase.from("visitas").delete().eq("id", id);
    load();
  }

  const grouped = useMemo(() => {
    const map = new Map<string, any[]>();
    for (const v of items) {
      const dia = new Date(v.data_hora).toISOString().slice(0, 10);
      if (!map.has(dia)) map.set(dia, []);
      map.get(dia)!.push(v);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [items]);

  return (
    <div className="p-8">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Visitas</h1>
          <p className="mt-1 text-sm text-muted-foreground">Agenda de visitas aos imóveis.</p>
        </div>
        <Button onClick={() => setShowForm((s) => !s)}>
          <Plus className="mr-2 h-4 w-4" /> Nova visita
        </Button>
      </header>

      {showForm && (
        <div className="mb-6 rounded-xl border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Imóvel *</Label>
              <Select value={form.imovel_id} onValueChange={(v) => setForm({ ...form, imovel_id: v })}>
                <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                <SelectContent>
                  {imoveis.map((i) => <SelectItem key={i.id} value={i.id}>{i.titulo}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Corretor</Label>
              <Select value={form.corretor_id} onValueChange={(v) => setForm({ ...form, corretor_id: v })}>
                <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>
                  {corretores.map((c) => <SelectItem key={c.id} value={c.id}>{c.nome}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Lead</Label>
              <Select value={form.lead_id} onValueChange={(v) => setForm({ ...form, lead_id: v })}>
                <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>
                  {leads.map((l) => <SelectItem key={l.id} value={l.id}>{l.nome}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label>Data *</Label>
                <Input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
              </div>
              <div>
                <Label>Hora *</Label>
                <Input type="time" value={form.hora} onChange={(e) => setForm({ ...form, hora: e.target.value })} />
              </div>
              <div>
                <Label>Duração</Label>
                <Input type="number" min={10} step={5} value={form.duracao_min}
                  onChange={(e) => setForm({ ...form, duracao_min: Number(e.target.value) })} />
              </div>
            </div>
            <div className="md:col-span-2">
              <Label>Observações</Label>
              <Textarea value={form.observacoes} onChange={(e) => setForm({ ...form, observacoes: e.target.value })} />
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancelar</Button>
            <Button onClick={add}>Agendar</Button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-sm text-muted-foreground">Carregando…</div>
      ) : grouped.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <Calendar className="mx-auto h-10 w-10 text-muted-foreground/60" />
          <p className="mt-3 text-sm text-muted-foreground">Nenhuma visita agendada.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([dia, vs]) => (
            <section key={dia}>
              <h2 className="mb-2 text-sm font-semibold uppercase text-muted-foreground">
                {new Date(dia + "T00:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" })}
              </h2>
              <div className="space-y-2">
                {vs.map((v) => (
                  <div key={v.id} className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold">
                          {new Date(v.data_hora).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                        <span className="font-medium">{v.imovel?.titulo ?? "—"}</span>
                        <Badge variant={STATUS_VARIANT[v.status]}>{STATUS_LABEL[v.status]}</Badge>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {v.duracao_min}min · {v.corretor?.nome ?? "sem corretor"} · {v.lead?.nome ?? "sem lead"}
                      </div>
                      {v.observacoes && <div className="mt-1 text-xs text-muted-foreground">{v.observacoes}</div>}
                    </div>
                    <div className="flex items-center gap-1">
                      <Select value={v.status} onValueChange={(s) => setStatus(v.id, s)}>
                        <SelectTrigger className="h-8 w-36"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {Object.entries(STATUS_LABEL).map(([k, l]) => (
                            <SelectItem key={k} value={k}>{l}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button variant="ghost" size="icon" onClick={() => remove(v.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}