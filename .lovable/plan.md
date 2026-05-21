## Plano: Funcionalidades estilo grandes portais imobiliários

Implementação em **6 fases incrementais**. Cada fase entrega valor isolado e pode ser aprovada/pausada independentemente.

---

### Fase 1 — Busca e Descoberta (alta prioridade)
Foco no que mais converte visitante em lead.

- **Busca por mapa** em `/buscar` com Leaflet + OpenStreetMap (gratuito), clusters via `leaflet.markercluster`, e desenho de área (polígono/raio) com `leaflet-draw`
- **Filtros avançados** expandidos: faixa de preço, m², quartos, suítes, vagas, aceita pet, mobiliado, condomínio, IPTU, características (piscina, churrasqueira, etc.)
- **Autocomplete de bairros/cidades** ao digitar (lookup em `imoveis` agrupado)
- **Buscas salvas + alertas** por e-mail: nova tabela `buscas_salvas` + cron diário que dispara e-mail quando há match
- **Comparador de imóveis** público (até 3) em `/comparar` — versão pública do `app.imoveis.comparar` já existente

### Fase 2 — Página do Imóvel enriquecida
Aumentar tempo de permanência e conversão no anúncio.

- **Galeria com vídeo** + suporte a YouTube/Vimeo (já tem fotos)
- **Tour virtual 360°** via embed (Matterport/Kuula URL no cadastro)
- **Planta baixa** como imagem destacada
- **Calculadora de financiamento** embarcada no anúncio (reusa `/calculadoras`)
- **Simulador de aluguel** (parcela + condomínio + IPTU)
- **Imóveis similares** na sidebar (mesma região + faixa de preço)
- **Histórico de preço** do anúncio (já há `imovel_historico` — exibir gráfico)
- **Score do bairro** (mock inicial com dados estáticos por bairro, sem API externa)

### Fase 3 — Comunicação e Visitas
Fechar o ciclo lead → visita → proposta.

- **Chat em tempo real** com Supabase Realtime (já existe `chat_conversations` — adicionar indicador online/digitando)
- **Agendamento de visita público** com slots de disponibilidade do corretor (reusa `visitas`)
- **WhatsApp direto** com mensagem pré-formatada (link `wa.me`)
- **Notificações push** via Web Push API para corretor receber lead instantaneamente

### Fase 4 — Área do Visitante logado
Já temos auth — falta o "espaço pessoal".

- **Favoritos com pastas** (nova tabela `favoritos` + `favoritos_pastas`)
- **Comparações salvas**
- **Alertas personalizados** vinculados a buscas salvas (e-mail + push)
- **Histórico de visitas** agendadas pelo próprio usuário
- **Perfil público** mínimo (avatar, nome, preferências)

### Fase 5 — Para Corretores/Imobiliárias (CRM++)
Aproveitar a base multi-tenant existente.

- **Dashboard de leads em funil Kanban** (já há `lead_funis`/`lead_funil_etapas` — falta UI Kanban com drag-drop)
- **Estatísticas por anúncio**: views, contatos, favoritados, posição na busca (nova tabela `imovel_metricas_diarias`)
- **Destaque pago** (campo `destaque_ate` + ordenação na busca + cobrança via Stripe)
- **Selo de verificação** da imobiliária (campo `tenants.verificado` + processo manual no admin)
- **Importação XML em massa** (já há feeds OLX/VRSync — adicionar importador inverso)

### Fase 6 — Confiança, SEO e Performance
Polimento e escala.

- **Verificação de anúncio** (selo "Verificado" + workflow no admin)
- **Avaliações de corretores** (estrelas + comentários — nova tabela `corretor_avaliacoes`)
- **Denúncia de anúncio** (nova tabela `denuncias`)
- **PWA**: manifest + service worker para "instalar app"
- **Schema.org RealEstateListing** completo em `/imovel/$slug` (JSON-LD)
- **Sitemap dinâmico** por cidade/bairro (já há sitemap por tenant — expandir)

---

### Sugestão de ordem de execução

Recomendo começar pela **Fase 1** (busca por mapa + filtros + buscas salvas) — é a maior alavanca de conversão e dá um salto perceptível de "portal profissional".

Depois **Fase 2 + Fase 4** juntas (página rica + favoritos) porque uma sustenta a outra.

**Fases 3, 5, 6** podem rodar em paralelo conforme prioridade comercial.

---

### Observações técnicas

- Mapa: usar **Leaflet** (gratuito, sem API key) em vez de Mapbox para evitar custo
- Realtime: usar Supabase Realtime que já está disponível
- Push: Web Push API nativa (sem Firebase)
- Pagamento de destaque: Stripe Checkout (Lovable Payments)
- Todas tabelas novas com RLS por tenant
- Cron jobs (alertas, métricas diárias) via `pg_cron` chamando rotas `/api/public/cron/*` com HMAC

---

### Aprovação

Confirme:
1. **Aprovar plano completo** e começar pela Fase 1?
2. **Implementar só uma fase específica?** (qual?)
3. **Reordenar prioridades?**