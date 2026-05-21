# imob365 — Plano consolidado (v3 final)

Plataforma híbrida (marketplace público + SaaS para imobiliárias) com módulos plugáveis, integração com portais externos (OLX/VivaReal/ZAP), painel administrativo estilo WordPress e infra self-hosted prioritariamente gratuita.

---

## 1. Stack e hospedagem

**Desenvolvimento** → Lovable (TanStack Start + Lovable Cloud/Postgres) até MVP estável.
**Produção final** → **VPS Hostinger KVM 1** (1 vCPU, 4 GB RAM, 50 GB NVMe).

### Estratégia para migrar sem retrabalho
Construímos no Lovable com padrões portáveis:
- Postgres puro + RLS (nativo, não-proprietário).
- Storage abstraído (`StorageProvider`): Lovable Cloud em dev → MinIO/S3 na VPS.
- Server functions em TypeScript que rodam tanto no runtime do Lovable quanto em Node.js puro na VPS.
- Auth: manter Supabase Auth no dev → migrar para Supabase self-hosted **ou** auth próprio simples na VPS (mesma interface de cliente).

### Arquitetura final na VPS (Docker Compose, tudo gratuito)
```text
[Caddy — HTTPS automático Let's Encrypt + reverse proxy]
   ├── app Node.js (TanStack Start build standalone)
   ├── Postgres 16
   ├── MinIO (fotos de imóveis, S3-compatível)
   ├── Redis (cache + filas BullMQ)
   ├── Meilisearch (busca de imóveis, <100 MB RAM)
   └── n8n (workflows internos, opcional)
```
**Atenção ao dimensionamento**: KVM 1 com 4 GB é apertado. Recomendação: começar sem Supabase self-hosted e escalar para KVM 2 ao passar de ~50 imobiliárias ativas.

**CI/CD**: GitHub Actions → SSH → `docker compose pull && up -d`. Backup diário do Postgres em Backblaze B2 (10 GB free).

---

## 2. Branding imob365

- **Logo**: salvar em `src/assets/logo-imob365.png` + gerar variações (mono branca, ícone, favicon 32/512).
- **Paleta** (extraída do logo):
  - Primary: laranja `#F2762E`
  - Foreground: preto `#0A0A0A`
  - Background: branco `#FFFFFF` (dark: `#0A0A0A`)
  - Muted: cinza `#F5F5F5`
  - Gradient primary: laranja → laranja claro
  - Shadow elegant: sombra com tint laranja
  Tokens em `src/styles.css` no formato **oklch** (light + dark).
- **Tipografia** (extraída de imob365.com.br — base Inter): **Inter** para body + **Inter Tight** (ou Inter 700/800) para headings. Carregamento via Google Fonts.
- **Tom**: profissional, denso, SaaS imobiliário (não residencial-aconchegante).

---

## 3. Integrações — 100% gratuitas/self-hosted

| Necessidade | Solução gratuita na VPS |
|---|---|
| E-mail transacional | **Listmonk** ou **Postal** self-hosted via SMTP do domínio; fallback Brevo free (300/dia) |
| WhatsApp | **WAHA** self-hosted (HTTP API baseado em WhatsApp Web) — usar números dedicados |
| Pagamentos | **Mercado Pago** (PIX gratuito) + boleto via API gratuita do banco do cliente |
| Assinatura digital | **DocuSeal** self-hosted (open-source, válido com ICP-Brasil) |
| Mapas | **MapLibre + OpenStreetMap** / OpenFreeMap |
| Geocoding | **Nominatim** self-hosted |
| Busca | **Meilisearch** self-hosted |
| Analytics | **Umami** self-hosted |
| CNPJ | **BrasilAPI** (gratuita) |
| CEP | **ViaCEP** (gratuita) |
| CRECI | Upload manual da certidão + scraping educado do site público estadual |
| Captcha | **Cloudflare Turnstile** (free) |
| Erros | **GlitchTip** self-hosted (Sentry-compatível) |
| Cartórios / e-Notariado / ONR | Stub manual no MVP — sem alternativa gratuita; integração paga só sob demanda do cliente |

---

## 4. Módulo: Integração com portais externos

Padrão de mercado BR: cada imobiliária expõe um **feed XML** consumido pelos portais.

- **MVP**: feed **VRSync** (cobre VivaReal + ZAP + Wimoveis + portais menores). Rota pública `/api/public/feeds/$tenant/$portal.xml` com cache + ETag.
- **Fase 2**: adapters **OLX Realty XML** e **ImovelWeb XML**.
- **Fase 3**: APIs de parceiros + sincronização bidirecional.
- **Importador reverso**: lê VRSync XML de ERPs (Jetimob/Vista/Imobzi) + CSV para migração.
- Por imóvel: checkbox "publicar em: [ ] OLX [ ] VivaReal [ ] ZAP". Painel mostra última leitura do crawler de cada portal e erros de validação.

---

## 5. Módulo: Painel admin estilo WordPress

### 5.1 Super-admin (`/admin/*`, role `super_admin`)
Tenants (CRUD + suspender + impersonate auditado), planos SaaS, catálogo de módulos on/off, integrações globais (Mercado Pago plataforma, SMTP, WAHA, MinIO), templates (e-mail, contrato, landing), taxonomias globais, feature flags, auditoria.

### 5.2 Admin do tenant (`/app/configuracoes/*`)
Dados da imobiliária (logo, cor, CNPJ, CRECI-J, domínio próprio), módulos do plano (UI gerada do `settings_schema` igual ACF/wp-admin), integrações próprias (chaves OLX/VivaReal, conta MP, número WAHA), usuários e papéis, funil customizável, comissionamento, campos customizados em imóveis/leads, webhooks de saída.

### 5.3 Sistema de módulos plugáveis
```text
modules(slug, nome, versao, settings_schema JSONB, requires_plan, depends_on[])
tenant_modules(tenant_id, module_slug, enabled, settings JSONB)
plans(slug, modulos_incluidos[], limites_json)
```
Gating server-side obrigatório em toda server function: `requireModule('integrations.olx')`.

### 5.4 CMS leve
Páginas estáticas (sobre, política, blog), editor TipTap, SEO por página, banners da home configuráveis.

### 5.5 White-label
Subdomínio (`imobX.imob365.com.br`) ou domínio próprio, validação por DNS TXT.

---

## 6. MVP — escopo final

| Bloco | Itens |
|---|---|
| Core | Auth multi-tenant, RBAC em `user_roles`, RLS por tenant, audit log, branding imob365 |
| Catálogo público | CRUD imóvel, busca/filtros, mapa MapLibre, página SEO, favoritos |
| CRM | Captura, funil, distribuição round-robin, inbox WhatsApp via WAHA |
| Corretores | Cadastro + upload CRECI, comissionamento básico |
| Portais externos | Feed VRSync + importador VRSync/CSV |
| Admin global | Super-admin: tenants, planos, módulos on/off, integrações |
| Admin tenant | Configurações, integrações próprias, usuários, campos custom, white-label básico |
| Jurídico/Financeiro/Cartório | Cadastro manual + upload PDF (DocuSeal stub no MVP) |
| Billing SaaS | Mercado Pago (PIX manual no MVP) + gating de módulos por plano |

---

## 7. Modelo de dados (resumo)

```text
tenants(id, slug, nome, cnpj, plano_id, dominio_proprio, tema_json, status)
profiles(id, user_id, tenant_id, ...)
user_roles(user_id, tenant_id, role)              -- super_admin, admin, broker, juridico, financeiro
modules(slug, nome, versao, settings_schema_json, requires_plan, depends_on, permissions)
tenant_modules(tenant_id, module_slug, enabled, settings_json)
plans(slug, nome, preco, modulos_incluidos[], limites_json)
global_settings(key, value_json)

imoveis(id, tenant_id, ...)
imovel_fotos(imovel_id, url_minio, ordem)
imovel_portais(imovel_id, portal_slug, publicar, listing_id_externo)
portal_feeds(tenant_id, portal_slug, enabled, last_pulled_at, last_pull_ua, validation_status)

leads, lead_interacoes, visitas, funil_etapas
corretores(id, tenant_id, user_id, creci, creci_uf, comissao_padrao)
contratos, financeiro_lancamentos, audit_log
cms_pages, custom_fields, custom_field_values, webhooks_out
```
Todas com `tenant_id` + RLS, exceto `modules`, `plans`, `global_settings` (super-admin).

---

## 8. Rotas principais

```text
Público
/                                Landing imob365
/buscar                          Marketplace nacional
/imovel/$slug                    Página do imóvel (SEO)
/imobiliaria/$slug | /corretor/$slug
/api/public/feeds/$tenant/vrsync.xml

App (autenticado)
/app                             Dashboard
/app/imoveis | /app/leads | /app/corretores
/app/contratos | /app/financeiro (stubs)
/app/portais
/app/configuracoes/*             integrações, white-label, usuários, módulos, campos
/app/cms/paginas

Super-admin
/admin/tenants | /planos | /modulos | /integracoes | /templates | /auditoria
```

---

## 9. Segurança (OWASP Top 10) — destaques

- **A01**: RLS por `tenant_id` + checagem de role server-side + gating de módulos.
- **A02**: argon2/bcrypt, TLS via Caddy automático, secrets em `.env`.
- **A03**: queries parametrizadas, Zod em toda input, DOMPurify server-side no CMS.
- **A04**: threat modeling por módulo, rate-limit no Caddy.
- **A05**: Caddy headers (HSTS, CSP, X-Frame-Options), Postgres só em rede Docker interna.
- **A07**: rate-limit login, MFA TOTP opcional, sessões httpOnly+Secure+SameSite.
- **A08**: HMAC em webhooks, deps pinadas, Renovate bot.
- **A09**: audit_log append-only, impersonate logado, GlitchTip p/ erros.
- **A10**: allowlist em webhooks de saída e fetch a partir de input do usuário.
- **Feeds públicos**: nunca expor PII, rate-limit por IP, marca-d'água anti-scraping.
- **LGPD**: consentimento explícito, endpoints export/delete, DPO, `pgcrypto` em colunas sensíveis.

---

## 10. Roadmap

| Fase | Quando | Entrega |
|---|---|---|
| 0 Setup | Sem 1 | Branding imob365, design system, auth multi-tenant, RLS, shells super-admin/app |
| 1 MVP no Lovable | Sem 2–10 | Catálogo + CRM + corretores + admin tenant + módulos + feed VRSync + MP manual |
| 2 Migração VPS | Sem 11–12 | Docker Compose KVM 1, Caddy, MinIO, Meilisearch, WAHA, CI/CD, backups |
| 3 Integrações reais | Sem 13–20 | DocuSeal, adapter OLX, adapter ImovelWeb, GlitchTip, Umami |
| 4 Escala | Mês 6+ | Marketplace de corretores, BI, PWA, e-Notariado sob demanda |

---

## 11. Próximos passos ao aprovar este plano

1. Copiar logo para `src/assets/logo-imob365.png` e gerar variações.
2. Atualizar `src/styles.css` com tokens imob365 (oklch laranja `#F2762E` + Inter).
3. Atualizar `__root.tsx` (title, description, OG, fontes).
4. Habilitar **Lovable Cloud**.
5. Criar schema inicial: `tenants`, `user_roles` (+ enum `app_role`), `modules`, `tenant_modules`, `plans`, `profiles`, função `has_role`.
6. Auth multi-tenant + páginas `/login`, `/signup` + seed do `super_admin`.
7. Shells `/admin` (super-admin) e `/app` (tenant) com layout autenticado e RBAC.
8. Landing pública imob365.