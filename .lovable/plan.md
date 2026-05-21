## Módulo de Chat Interno (estilo OLX) — Fases 1 a 4

Chat 1:1 entre interessado (logado) e corretor responsável (ou gestor/admin do tenant), amarrado a um imóvel. Sem anexos no MVP — apenas texto + respostas rápidas.

## Decisões confirmadas

1. Só usuários logados iniciam conversa (sem chat anônimo). Visitante não logado clicando em "Conversar" é levado a `/login?redirect=...`.
2. Escopo do MVP até Fase 4 (chat funcional ponta-a-ponta). Fases 5–6 (presence "digitando", arquivar/bloquear, métricas de tempo de resposta, stats no perfil) ficam para depois.
3. Mensagens só de texto + respostas rápidas. Sem upload de imagens/PDFs.
4. Conversa pertence ao `corretor_responsavel_id` do imóvel; gestores/admins do mesmo tenant também leem/respondem, mantendo identidade real do autor (`sender_user_id`).

## Modelo de dados (nova migration)

```text
chat_conversations
  id uuid pk
  tenant_id uuid          -- tenant do imóvel/corretor
  imovel_id uuid          -- FK imoveis
  interessado_user_id uuid -- auth.users do comprador
  corretor_user_id uuid   -- auth.users do corretor responsável (snapshot)
  assunto text            -- título do imóvel no momento da criação
  last_message_at timestamptz
  last_message_preview text
  last_sender_role text   -- 'interessado' | 'corretor'
  unread_interessado int default 0
  unread_corretor int default 0
  created_at, updated_at
  UNIQUE(imovel_id, interessado_user_id)
  index (tenant_id, last_message_at desc)
  index (interessado_user_id, last_message_at desc)

chat_messages
  id uuid pk
  conversation_id uuid    -- FK chat_conversations on delete cascade
  tenant_id uuid          -- denormalizado p/ RLS rápida
  sender_user_id uuid
  sender_role text check in ('interessado','corretor','system')
  content text not null check (length(content) between 1 and 4000)
  kind text default 'text' check in ('text','quick_reply','system')
  read_at timestamptz
  created_at timestamptz default now()
  index (conversation_id, created_at desc)

chat_quick_replies
  id uuid pk
  tenant_id uuid
  label text
  content text
  ordem int default 0
  ativo bool default true
```

RLS (usando funções já existentes `is_member_of_tenant`, `has_role_in_tenant`):

- `chat_conversations`
  - SELECT: `interessado_user_id = auth.uid()` OR `is_member_of_tenant(auth.uid(), tenant_id)`
  - INSERT: `interessado_user_id = auth.uid()` (interessado cria) — server fn valida o resto
  - UPDATE: mesma regra do SELECT (para atualizar contadores/last_message)
- `chat_messages`
  - SELECT: pertence a uma conversa visível (subquery)
  - INSERT: `sender_user_id = auth.uid()` AND remetente é membro da conversa
- `chat_quick_replies`
  - SELECT: `is_member_of_tenant(...)`
  - WRITE: `has_role_in_tenant(..., 'admin')`

Realtime: `ALTER PUBLICATION supabase_realtime ADD TABLE chat_conversations, chat_messages`.

Seed: ao criar tenant (ou via backfill nesta migration) inserir 4 quick replies padrão: "Desculpe, não aceito oferta.", "Qual é a sua oferta?", "Desculpe, já vendi.", "Sim, ainda está disponível."

## Server functions (`src/lib/chat.functions.ts`)

Todas autenticadas via `requireSupabaseAuth`, com validação Zod:

- `listConversations({ filter: 'todas'|'vendendo'|'comprando', search? })` — devolve conversas + dados do imóvel (título, foto capa, preço) + contraparte (nome, avatar). Filtros: `vendendo` exige ser membro do tenant; `comprando` exige `interessado_user_id = auth.uid()`.
- `getConversation({ id })` — header + cartão do imóvel + papel do usuário atual (`interessado`|`corretor`).
- `getMessages({ conversationId, before?, limit=50 })` — paginação cursor.
- `sendMessage({ conversationId, content, kind })` — insere mensagem, atualiza `last_message_*` e zera unread do remetente / incrementa unread da contraparte; cria `notifications` row para a contraparte.
- `markRead({ conversationId })` — atualiza `read_at` das mensagens da contraparte e zera o contador do papel atual.
- `startConversationFromImovel({ imovelId, firstMessage })` — `INSERT ... ON CONFLICT (imovel_id, interessado_user_id) DO NOTHING RETURNING id`, depois chama `sendMessage`. Resolve `corretor_user_id` via `imoveis.corretor_responsavel_id → corretores.user_id`. Bloqueia o próprio dono do imóvel iniciar conversa consigo.
- `listQuickReplies()` — só para corretores.

## UI

Rotas novas (dentro do shell autenticado `app.*`):

- `src/routes/app.chat.tsx` — layout 2 colunas: lista à esquerda, painel vazio à direita ("Selecione uma conversa").
- `src/routes/app.chat.$id.tsx` — mesma lista + thread aberta + cartão do imóvel à direita (em ≥xl 3 colunas).
- `src/routes/conta.chat.tsx` e `src/routes/conta.chat.$id.tsx` — versão interessado. Pathless layout `_authenticated` já cobre login.
- Botão **"Conversar com o anunciante"** em `src/routes/imovel.$slug.tsx`. Se não logado → `/login?redirect=...`. Se logado → chama `startConversationFromImovel` e navega para `/conta/chat/<id>`.
- Item "Chat" na sidebar do AppShell com badge de não lidas (somatório `unread_corretor` das conversas do tenant onde o usuário é membro).

Componentes em `src/components/chat/`:
`ChatLayout`, `ConversationList`, `ConversationListItem` (foto do imóvel, contraparte, snippet, horário relativo, badge unread), `ChatHeader` (nome + "Ver perfil" + último acesso), `MessageList`, `MessageBubble` (timestamp, ✓✓ quando `read_at`), `Composer` (textarea + envio Enter), `QuickReplies` (chips), `SafetyBanner` ("Nunca compartilhe dados sensíveis por este chat"), `ListingCard` (imóvel ao lado), `EmptyState`, `FilterTabs` (Todas/Vendendo/Comprando — só no painel corretor; interessado vê só "Comprando"), `SearchInput`.

Realtime hook `src/hooks/useChatRealtime.ts`:
- Assina `postgres_changes` em `chat_messages` filtrando por `conversation_id`
- Invalida queries do React Query (`['chat','messages',id]` e `['chat','conversations']`)

Tokens do design system (`bg-card`, `text-muted-foreground`, `border-border`, `bg-primary text-primary-foreground` para bolhas próprias, `bg-muted` para bolhas da contraparte). Zero cor literal.

## Notificações

`sendMessage` insere linha em `notifications` (tabela já existente) para o destinatário com link `/conta/chat/<id>` ou `/app/chat/<id>` conforme papel. `NotificationBell` já existente exibe.

## Plano de execução (fases)

```text
Fase 1 — Migration + RLS + Realtime publication + seed de quick replies
Fase 2 — chat.functions.ts (todas as RPCs com Zod)
Fase 3 — UI corretor: /app/chat + /app/chat/$id, item na sidebar com badge,
          realtime, markRead automático ao abrir
Fase 4 — UI interessado: /conta/chat + /conta/chat/$id, botão "Conversar"
          em /imovel/$slug com gate de login e criação da thread
```

Tudo via `createServerFn` (TanStack), nada de Edge Function. Sem alterar arquivos auto-gerados (`client.ts`, `types.ts`, `routeTree.gen.ts`).

## Riscos e mitigações

- **Volume de mensagens**: paginação cursor (`before`) + índice `(conversation_id, created_at desc)`.
- **Spam de leads frios**: rate-limit simples no servidor (máx N conversas iniciadas por usuário / hora) — adiciono na Fase 2.
- **Privacidade**: thread vinculada a `imovel_id`; se o imóvel for despublicado, a conversa continua acessível aos participantes (apenas o card lateral mostra "imóvel indisponível").
- **Identidade do corretor**: snapshot em `corretor_user_id` no momento da criação para que troca de responsável no imóvel não tire a conversa do corretor original.

Próximo passo após aprovação: rodar a migration da Fase 1.
