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
