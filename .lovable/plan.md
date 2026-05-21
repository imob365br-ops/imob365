## Comparativo Plano Estratégico × Implementação Atual

Análise do que o seu planejamento prevê versus o que já existe no projeto imob365 hoje, organizado por área funcional. No final, um plano de evolução priorizado.

---

### 1. Já implementado (cobertura boa)

**CRM / Comercial**
- Leads (captura, scoring básico, configurações, interações) — `app.leads.*`
- Funil/pipeline rudimentar via status do lead
- Visitas — `app.visitas.tsx`
- Distribuição/roteamento de leads — `app.leads.configuracao.tsx`

**Gestão de imóveis**
- Cadastro, fotos, detalhe e listagem — `app.imoveis.*`
- Páginas públicas do imóvel — `imovel.$slug.tsx`
- Busca pública — `buscar.tsx`

**Portais e integrações**
- Feeds XML OLX e VivaReal (`api.public.feeds.*`)
- Configuração de portais — `app.portais.tsx`
- API pública v1 (imóveis, leads) e webhooks de saída — `tenant_api_keys`, `tenant_webhooks`, `webhook_deliveries`

**Jurídico**
- Contratos, templates, partes, impressão — `app.contratos.*`
- Biblioteca de modelos (locação, venda, parceria, etc.) recém-adicionada
- Cartórios — `app.cartorios.tsx`

**Financeiro**
- Lançamentos financeiros — `app.financeiro.*`
- Comissões — `app.comissoes.index.tsx`

**Multi-tenant / SaaS**
- Tenants, domínios, planos, módulos por tenant, branding, equipe
- Site institucional por tenant — `site.$slug.*`, `app.site.tsx`
- Página pública de planos — `planos.tsx`
- Super-admin — `admin.*` (tenants, planos, módulos, integrações, auditoria, emails)

**Marketing/SEO**
- Sitemap por tenant, robots.txt, feeds, perfil público do corretor

**Infra/Segurança**
- Auditoria (`audit_log`), RLS, user_roles, notificações, email log/suppression
- API keys por tenant, webhooks assinados

---

### 2. Lacunas críticas (alto valor, baixa cobertura)

**IA generativa e conversacional** — central no plano, ausente no produto
- Descrição automática de imóveis com IA
- Geração de copy para redes/portais e roteiros de vídeo
- SDR/atendente virtual (chat IA 24/7) qualificando leads
- IA de matching cliente × imóvel
- Home staging virtual / remoção de objetos (IA visual)
- IA preditiva (probabilidade de fechamento, melhor horário, churn)
- Não existe integração com Lovable AI Gateway no projeto

**Chat / comunicação omnichannel**
- Não há chat interno em tempo real entre corretor/lead/cliente
- Sem integração WhatsApp (Cloud API), Instagram DM, e-mail transacional unificado
- Notificações existem mas não há central de mensagens

**Experiência social (proposta-chave do plano)**
- Sem feed social de imóveis, stories, vídeos curtos/swipe
- Sem seguidores, engajamento, ranking/gamificação de corretor
- Perfil do corretor existe (`corretor.$slug.tsx`) mas é institucional, não social

**Mobile / PWA**
- Projeto é web responsivo (TanStack Start), sem manifest PWA, sem service worker, sem app mobile
- Plano pede mobile-first e React Native

**Crédito imobiliário e Open Finance**
- Nenhuma análise de crédito automatizada
- Sem integração com bancos / correspondentes / Open Finance
- Sem marketplace de crédito

**Assinatura eletrônica**
- Contratos têm impressão, mas não há fluxo de assinatura digital (Clicksign/DocuSign/D4Sign)
- Sem trilha de auditoria de assinatura

**Documental avançado**
- Sem consulta automática a cartórios/certidões (a tabela `cartorio_registros` é só registro manual)
- Sem checklist jurídico automatizado por tipo de operação
- Sem OCR/validação de documentos enviados

**Vistoria digital e tour virtual**
- Sem módulo de vistoria com fotos georreferenciadas e laudo
- Sem suporte nativo a tour 360°/matterport nos imóveis

**Marketing automation**
- Anúncios saem nos portais (feeds), mas não há automação de campanhas (Meta Ads, Google Ads)
- Sem agendador de posts para redes sociais
- Sem nurturing/sequências de e-mail e WhatsApp por estágio de funil

**Analytics / BI**
- Existe `app.relatorios.tsx` (provavelmente básico) e `audit_log`
- Faltam: dashboards de conversão por canal, CAC/LTV, heatmaps, atribuição, BI em tempo real
- Sem data lake / event tracking estruturado

**Cobrança, repasses e garantias de locação**
- Financeiro existe mas não há boletos/PIX automáticos, régua de cobrança, repasses de aluguel ao proprietário
- Sem integração com garantidoras locatícias (CredPago, Garantti, fiança)

**Treinamento / pessoas**
- Não há módulo de academia, trilhas, base de conhecimento, onboarding estruturado, gestão de desempenho

**Precificação e inteligência de mercado**
- Sem avaliação automática (CMA) baseada em comparáveis
- Sem painel de demanda por bairro/tipo

**Pagamentos SaaS**
- Plano de monetização SaaS mas sem Stripe/Paddle conectado para cobrança das imobiliárias

**Segurança avançada**
- Sem MFA configurado na auth
- Sem WAF/SIEM (parte é responsabilidade da infra Lovable Cloud)
- LGPD: falta portal do titular (exportação/exclusão de dados), gestor de consentimento, política versionada

**Agentes autônomos de IA**
- AI SDR / Closer / Marketing / Analytics / Trainer — todos previstos, nenhum existe

---

### 3. Lacunas médias (incremento de valor)

- Recomendações personalizadas e busca semântica de imóveis (vector search)
- Favoritos e alertas de novos imóveis para o comprador
- App do comprador com perfil de busca salvo
- Integrações ERP/CRM externos (HubSpot, Salesforce, RD Station)
- White-label / multi-marca avançado (já há domínios e branding, falta tema completo)
- Marketplace de serviços (fotógrafo, advogado, mudança)
- Programa de referral / indicações com tracking

---

### 4. Implementado parcialmente (precisa amadurecer)

| Área | O que tem | O que falta |
|---|---|---|
| Funil de vendas | status de lead | kanban arrastável, previsão de fechamento, ciclo médio |
| Notificações | tabela + prefs | central in-app, push web, push mobile |
| Auditoria | `audit_log` | visualização rica, exportação, alertas de segurança |
| Branding por tenant | logo/cores | tema completo (tipografia, dark mode, componentes) |
| Importação | tela existe | mapeador de planilha guiado, importação de portais concorrentes |
| Custom fields | tabela existe | UI de edição amigável por entidade |
| Relatórios | rota existe | dashboards configuráveis, exportação agendada |

---

### 5. Roadmap sugerido (por fases)

```text
FASE A — Fundamentos faltantes (4–6 sprints)
  1. IA Gateway: descrição automática de imóvel + geração de copy
  2. Chat interno em tempo real (Supabase Realtime) corretor↔lead
  3. Integração WhatsApp Cloud API (envio + recebimento)
  4. Assinatura eletrônica (Clicksign ou D4Sign) nos contratos
  5. Kanban de funil arrastável + previsão básica
  6. MFA + portal LGPD do titular
  7. PWA (manifest + service worker + offline básico)

FASE B — Diferenciação e crescimento
  8. AI SDR conversacional qualificando leads no chat e WhatsApp
  9. Matching IA cliente×imóvel + busca semântica (embeddings)
 10. Feed social + stories + perfil social do corretor
 11. Avaliação automática (CMA) com comparáveis
 12. Marketing automation: sequências por estágio, agendamento de posts
 13. Cobrança SaaS (Stripe) para os planos
 14. Dashboard BI com CAC/LTV/conversão por canal

FASE C — Escala e ecossistema
 15. Integração bancos / Open Finance / marketplace de crédito
 16. Vistoria digital + tour 360°
 17. Garantidoras locatícias + boleto/PIX + repasse automático
 18. Academia imob365 (trilhas, certificações, onboarding)
 19. App mobile (React Native ou Capacitor sobre o PWA)
 20. Agentes autônomos IA (SDR, Closer, Marketing, Analytics)
 21. APIs públicas v2 + marketplace de integrações
```

---

### 6. Decisões necessárias antes de executar

Quando aprovar o plano, me diga:
- Por onde começar entre as 7 entregas da Fase A (sugiro IA generativa + WhatsApp + assinatura digital primeiro, porque destravam vendas reais).
- Provedor de WhatsApp (Meta Cloud API direto vs Z-API/Twilio).
- Provedor de assinatura (Clicksign tem melhor custo no Brasil; D4Sign também).
- Se quer Stripe ou Paddle para cobrar planos SaaS.
- Se vamos seguir só web/PWA agora e adiar mobile nativo, ou já iniciar Capacitor.

---

## Benchmark competitivo — funcionalidades vistas em outras plataformas

Levantamento a partir de Vista/Loft, Jetimob, Imobzi, Kenlo (Imob/Locação), Universal/Imoview, MIDAS, ImoFlow, Pilota, Cadimo, Immobile, BitChat, Loft Aluguel, Lofty (Chime), Follow Up Boss, kvCORE, BoomTown. Marcação: ✅ já existe no imob365 · 🟡 parcial · ❌ falta.

### CRM & Leads
- ✅ Funil único arrastável de leads
- ❌ Múltiplos funis configuráveis (compra, locação, captação, lançamento)
- ✅ Rodízio round-robin entre corretores
- ❌ Redistribuição automática por SLA (lead sem resposta em X min)
- ❌ Lead scoring / qualificação automática (regras + IA)
- ❌ Tarefas com lembrete e cadência de follow-up (drip)
- ❌ Power dialer / click-to-call com gravação
- ❌ E-mail marketing nativo + sequências
- ❌ Recuperação de leads frios automatizada
- ❌ App mobile nativo do corretor (iOS/Android — Capacitor planejado para Fase C)

### Imóveis & Catálogo
- ✅ Cadastro completo com fotos, custom fields, slug público
- ❌ Importação em massa (XML/CSV) — só esqueleto na rota `/importar`
- ❌ Match automático imóvel↔cliente + alertas para o lead quando entra imóvel compatível
- ❌ Reserva / placa virtual com bloqueio temporário
- ❌ Histórico por imóvel (visitas, propostas, anúncios)
- ❌ Tour 360°, vídeos, plantas interativas
- ❌ Geração automática de placas/encartes/PDF/post para redes
- 🟡 Selos visuais (novo, abaixou preço, exclusivo) — só `publicado/destaque`
- ❌ Mapa com clusterização e busca por raio
- ❌ Comparador de imóveis (lado a lado)

### Portais & Marketing
- ✅ Feed OLX/VivaReal/VRSync + Sitemap
- ❌ Integração nativa com ZAP, ImovelWeb, Casa Mineira, Mercado Livre, ChavesNaMão
- ❌ Estatística por portal (cliques, leads, custo por lead)
- ❌ Anúncios pagos automatizados (Meta Ads / Google Ads)
- ❌ Landing pages por imóvel/empreendimento com A/B
- ❌ Pixel Meta, GA4, GTM configuráveis pelo painel
- ❌ Captura por QR code em placa física
- ❌ Marketplace de parceria entre imobiliárias (cross-sell / DOC)

### Locação & Administração (gap grande)
- ❌ Cadastro de proprietários, inquilinos, fiadores
- ❌ Contrato de locação com reajuste IGPM/IPCA programado
- ❌ Boleto bancário + PIX para aluguel
- ❌ Repasse automático ao proprietário (split bancário)
- ❌ Régua de cobrança (lembrete → vencimento → negativação)
- ❌ Demonstrativo mensal proprietário/inquilino (PDF/e-mail)
- ❌ Vistoria digital com fotos georreferenciadas + assinatura
- ❌ Renovação automática de contrato
- ❌ Garantias: fiador, seguro fiança, caução, título de capitalização
- ❌ Multa/juros automáticos + acordos de dívida
- ❌ Cálculo de IR e DIMOB (declaração à Receita) automatizada
- ❌ Portal do inquilino e portal do proprietário (2ª via, extrato, chamados)
- ❌ Ordem de serviço / manutenção
- ❌ Histórico de inadimplência

### Vendas
- ✅ Contratos com partes, status, valor, comissão
- ❌ Proposta digital (lance, contraproposta, contraoferta) com trilha
- ❌ Tabela de comissão complexa (capitador + vendedor + gerente + split)
- ❌ Checklist documental por etapa da venda
- ❌ Análise de crédito + simulador de financiamento Caixa/BB/Itaú
- ❌ Esteira de aprovação bancária integrada

### Financeiro
- ✅ Lançamentos, categorias, comissão a pagar/paga
- ❌ DRE, fluxo de caixa projetado, conciliação bancária
- ❌ Múltiplas contas / centros de custo / plano de contas
- ❌ Emissão de NFS-e municipal
- ❌ Boleto/PIX próprio (banco-as-a-service)
- ❌ Conta digital integrada (Cora, Asaas, BTG Empresas)

### Jurídico
- ✅ Modelos de contrato + impressão + cartórios
- ❌ Reajuste contratual programado (cron)
- ❌ Workflow de inadimplência (notificação → cobrança → judicial)
- ❌ Cadastro de processos judiciais
- ❌ Assinatura ICP-Brasil + reconhecimento facial/biometria

### IA & Automação
- ✅ Geração de descrição, título e post de imóvel (Lovable AI)
- ❌ IA SDR no WhatsApp (qualifica, agenda visita, responde 24/7)
- ❌ Transcrição e sumário de ligações
- ❌ IA precificadora (avaliação automática por comparáveis)
- ❌ Matching preditivo imóvel↔lead
- ❌ Busca semântica (vetorial) por descrição livre
- ❌ Geração de e-mails/scripts personalizados
- ❌ Tradução automática de anúncios (EN/ES)

### Equipe & Gestão
- ✅ Equipe, papéis (admin/agente/super_admin), permissões básicas, auditoria
- ❌ Hierarquia broker > gerente > corretor > captador
- ❌ Permissões granulares por equipe e por módulo
- ❌ Metas + gamificação + ranking de corretores
- ❌ Treinamento/onboarding gamificado
- ❌ Dashboards de KPI por papel

### Relatórios & BI
- 🟡 Tela `app.relatorios` esquelética
- ❌ Funil completo com conversão por etapa
- ❌ ROI por canal / portal / anúncio
- ❌ Performance por corretor (atividades, conversões, ticket)
- ❌ Tempo médio até venda / até primeira resposta
- ❌ Mapa de calor de buscas (bairros, faixa de preço)
- ❌ Forecast de receita
- ❌ Exportação Excel/PDF agendada

### Comunicação Unificada
- ✅ Chat interno tempo real corretor↔lead (Supabase Realtime)
- ❌ Inbox omnichannel (WhatsApp + Instagram DM + Messenger + e-mail + Telegram + telefonia)
- ❌ Histórico unificado por contato
- ❌ Notas internas, menções `@`, áudio e anexos
- ❌ VoIP integrada com gravação
- ❌ Templates aprovados WhatsApp Business

### Cliente final / Captação
- ❌ Avaliação de imóvel online (lead magnet com IA)
- ❌ Formulário "quero vender / alugar meu imóvel"
- ❌ Plantão online / agendar visita pelo site público
- ❌ Calculadora de ITBI, financiamento, custo de mudança
- ❌ Alerta de novos imóveis por e-mail/WhatsApp para o lead

### Operações & Visitas
- 🟡 Tela `app.visitas` existe
- ❌ Integração com Google Calendar / Outlook
- ❌ Check-in por QR code na visita
- ❌ Captura de feedback pós-visita (NPS curto)
- ❌ Roteirização Google Maps para o corretor
- ❌ Confirmação automática WhatsApp 1h antes
- ❌ App offline para corretor em campo

### Segurança / Compliance
- ✅ MFA TOTP, LGPD portal, auditoria, RLS multi-tenant
- ❌ SSO Google Workspace / Microsoft Entra
- ❌ Backup/export agendado para storage externo
- ❌ Mascaramento de PII em logs e exports
- ❌ Trilha de consentimento LGPD por lead (opt-in/out)

### Empreendimentos / Lançamentos (gap inteiro)
- ❌ Cadastro de empreendimento (torres, plantas, espelho de vendas)
- ❌ Tabela de preços por unidade + condições
- ❌ Reserva online com bloqueio temporário
- ❌ Comissionamento por unidade e por equipe
- ❌ Distribuição de unidades por corretor/equipe

### Marketplace & Comunidade (alinhado à visão "social" do plano)
- ❌ Rede de parceiros entre imobiliárias (cross-sell, indicação)
- ❌ Programa de afiliados / indicação de cliente
- ❌ Feed social interno + stories
- ❌ Ranking público de imobiliárias por região

---

## Re-priorização sugerida (acoplada ao roadmap original)

**Fase A — terminar** (depende só de credenciais externas)
- WhatsApp Cloud API (recebe + envia + templates)
- Assinatura eletrônica nos contratos
- Cobrança SaaS (Stripe/Paddle)

**Fase A+ (novo, sem dependência externa)**
- Múltiplos funis configuráveis
- Lead scoring por regras + redistribuição SLA
- Tarefas / lembretes / cadência de follow-up
- Match automático imóvel↔lead + alerta para o lead
- Importação em massa de imóveis (XML/CSV)
- Comparador de imóveis e selos automáticos
- Dashboard de funil com taxa de conversão e tempo médio

**Fase B (diferenciação, parte planejada antes)**
- IA SDR no WhatsApp + transcrição de ligações
- Busca semântica (pgvector) + IA precificadora
- Feed social interno + gamificação
- Empreendimentos/lançamentos (cadastro + espelho de vendas)
- Inbox omnichannel
- Landing pages por imóvel + Pixel/GA/GTM
- Avaliação online (lead magnet)

**Fase C (locação, financeiro pesado, mobile)**
- Módulo Locação completo (contrato, boleto/PIX, repasse, DIMOB, vistoria digital, portais do inquilino e proprietário)
- Conta digital integrada (Cora/Asaas/BTG)
- NFS-e municipal
- Análise de crédito + simulador de financiamento (Caixa/BB/Itaú)
- App nativo via Capacitor
- SSO Google Workspace / Microsoft
- Marketplace de parcerias entre imobiliárias

**Fase D (escala / autonomia)**
- Open Finance, tour 360°, agentes autônomos de marketing
- Forecast preditivo, mapa de calor, BI exportável
- Tradução automática + expansão LATAM

---

## 7. Revisão final — tópicos adicionais identificados

Revisão complementar para garantir cobertura total. Itens novos (não citados antes) marcados com ➕.

### CRM & Atendimento
- ➕ ❌ Histórico de timeline unificado por lead (todos os toques: e-mail, ligação, visita, msg)
- ➕ ❌ Detecção de lead duplicado (merge inteligente por telefone/e-mail/CPF)
- ➕ ❌ Blacklist / lista de bloqueio de leads (spam, concorrente)
- ➕ ❌ Origem UTM completa (source/medium/campaign/content/term) por lead
- ➕ ❌ Webhook de entrada para captação (Facebook Lead Ads, Google Forms, RD)
- ➕ ❌ Resposta automática "primeiro contato" em < 1 min (SLA)

### Imóveis
- ➕ ❌ Versionamento / histórico de alterações do imóvel (preço, status, fotos)
- ➕ ❌ Watermark automático nas fotos com logo da imobiliária
- ➕ ❌ Reordenação drag-and-drop de fotos + foto de capa
- ➕ ❌ Detecção de fotos duplicadas / baixa qualidade (IA)
- ➕ ❌ Geocodificação automática a partir do endereço (mapa)
- ➕ ❌ Endereço aproximado público (privacidade do proprietário)
- ➕ ❌ Captação compartilhada (DOC) entre imobiliárias com split de comissão

### Locação (complementos)
- ➕ ❌ Reserva de áreas comuns (salão, churrasqueira) para condomínios geridos
- ➕ ❌ Gestão de chaves físicas (controle de retirada/devolução)
- ➕ ❌ Seguro incêndio obrigatório (cobrança e renovação automática)
- ➕ ❌ Rescisão antecipada com cálculo de multa proporcional

### Vendas (complementos)
- ➕ ❌ Workflow de aprovação interna de proposta (gerente assina antes do cliente)
- ➕ ❌ Permuta (imóvel + dinheiro / FGTS / financiamento misto)
- ➕ ❌ Cálculo de ITBI municipal por cidade

### Financeiro (complementos)
- ➕ ❌ Conciliação de extrato bancário (OFX/CNAB)
- ➕ ❌ Antecipação de comissão (adiantamento ao corretor)
- ➕ ❌ Provisão de comissão pendente vs realizada

### Marketing (complementos)
- ➕ 🟡 Pixels (GA4/GTM/Meta/Hotjar) — já configurável no painel
- ➕ ❌ Encurtador de URL próprio com tracking (bit.ly interno)
- ➕ ❌ Geração de QR Code para placa física + tracking
- ➕ ❌ Agendador de posts (Instagram, Facebook, LinkedIn) via Meta Graph
- ➕ ❌ Banco de criativos/templates de post compartilhado

### Comunicação
- ➕ ❌ Horário comercial / mensagens de ausência automáticas
- ➕ ❌ Roteamento por skill (idioma, região, tipo de imóvel)
- ➕ ❌ Avaliação CSAT pós-atendimento

### Empreendimentos (complementos)
- ➕ ✅ Cadastro de empreendimento (já existe em `app.empreendimentos.*`)
- ➕ ❌ Espelho de vendas tempo real (bloqueio otimista por unidade)
- ➕ ❌ Simulador de financiamento por unidade (CEF Casa Verde, SBPE)
- ➕ ❌ Integração com incorporadora (importação de tabela de preços)

### Mobile / PWA
- ➕ 🟡 PWA (manifest + SW) — instalado
- ➕ ❌ Push notifications web (VAPID) — só infra parcial
- ➕ ❌ Captura de foto direto do app durante visita
- ➕ ❌ Modo offline com sync (visitas em campo sem internet)

### Acessibilidade & i18n
- ➕ ❌ Contraste AA/AAA validado, navegação por teclado
- ➕ ❌ Internacionalização (pt-BR / en / es) para LATAM
- ➕ ❌ Modo escuro completo

### DevOps / Observabilidade
- ➕ ❌ Sentry / monitoramento de erros runtime
- ➕ ❌ Status page público (`/status` existe — falta uptime real)
- ➕ ❌ Feature flags por tenant (rollout gradual)
- ➕ ❌ A/B testing nativo

### Integrações ecossistema imobiliário brasileiro
- ➕ ❌ CRECI (validação de corretor por nº de registro)
- ➕ ❌ Receita Federal (consulta CPF/CNPJ)
- ➕ ❌ Serasa / SPC / Boa Vista (análise de inquilino)
- ➕ ❌ Correios (CEP, frete para mudança parceira)
- ➕ ❌ ChatGPT / Claude / Gemini direto para o cliente (já temos AI Gateway)

### Governança SaaS (super-admin)
- ➕ 🟡 Planos e módulos por tenant (existe)
- ➕ ❌ Métricas de uso por tenant (MRR, churn, NPS interno)
- ➕ ❌ Impersonate (super-admin "entra como" tenant para suporte)
- ➕ ❌ Limites por plano (qtd imóveis, usuários, msg/mês) com paywall
- ➕ ❌ Marketplace de apps/integrações por tenant

---

### Conclusão da revisão

Principais blocos ainda **não citados** no roadmap original e que valem ser priorizados em **Fase A+ / B**:
1. Histórico/timeline unificada do lead + dedupe + UTM completo
2. Versionamento de imóvel + geocodificação + watermark
3. Encurtador + QR + agendador de posts (fecha o ciclo de marketing)
4. Impersonate + limites por plano + métricas SaaS (necessários antes de cobrar)
5. Sentry + feature flags (antes de escalar tenants reais)
6. Push notifications web (PWA já está pronto para receber)
7. Integrações CRECI / Receita / Serasa (compliance e qualificação)

Os demais itens encaixam nas Fases C/D já planejadas.
