## Status do roadmap QA — Fases 1 a 4

Comparei item por item do `.lovable/plan.md` com o que realmente foi commitado.

### 🔴 Críticos — todos concluídos
| # | Item | Status |
|---|------|--------|
| 1 | Auth no cron `visitas-notificacoes` | ✅ apikey valida contra `SUPABASE_PUBLISHABLE_KEY` |
| 2 | RPC `public_historico_preco` + ajuste UI | ✅ migração aplicada, `HistoricoPreco` usa o RPC |
| 3 | Rota `/reset-password` | ✅ `src/routes/reset-password.tsx` criada |
| 4 | Cache de favoritos por usuário + invalidação | ✅ `FavoritoButton` com `invalidateFavoritosCache` |

### 🟡 Importantes — todos concluídos
| # | Item | Status |
|---|------|--------|
| 5 | `ImoveisSimilares` com `ilike` | ✅ |
| 6 | `SITE_URL` em `buscas-alertas` | ✅ com fallback |
| 7 | Regex de e-mail em `AgendarVisita` | ✅ |
| 8 | Rate-limit em `public_solicitar_visita` | ✅ máx. 3 pendentes/24h por e-mail+telefone |

### 🟢 Polimento — parcial
| # | Item | Status |
|---|------|--------|
| 9 | Clamp no `SimuladorFinanciamento` | ✅ `Math.min/max` no onChange |
| 10 | Lembrete imediato para visitas <24h | ❌ pendente |
| 11 | Tipar `to` em `conta.index` (remover `as any`) | ❌ pendente (linha 59 ainda usa `to as any`; linha 28 ainda usa `(supabase.rpc as any)`) |

### Extras feitos fora do roadmap
- Varredura de segurança Supabase: corrigido `has_role_in_tenant` (removido bypass de tenant nulo) e `search_path` fixado em `enqueue_email`/`delete_email`/`read_email_batch`/`move_to_dlq`. Demais findings ignorados com justificativa em `@security-memory`.

### Pendências sugeridas para o próximo build
1. **Item 11** — trocar `Link to={to as any}` por tipagem `LinkProps["to"]` em `src/routes/conta.index.tsx` e remover o `(supabase.rpc as any)` regenerando os tipos (`public_minhas_visitas` já existe em `types.ts`, então o cast pode sair).
2. **Item 10** — alterar `public_solicitar_visita` para enfileirar lembrete imediato quando `_data_hora - now() < interval '24 hours'` (insere registro com `lembrete_enviado_at IS NULL` e dispara `enqueue_email` direto, ou marca um flag que o cron pega no próximo ciclo).
3. **(opcional) Limpeza** — apagar `.lovable/plan.md` ou marcar como concluído, já que o roadmap virou histórico.

Confirma se devo executar 1, 2 e/ou 3 no próximo modo build?