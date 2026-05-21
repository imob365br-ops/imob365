## Planos por cota de módulos

Hoje cada plano (`plans.modulos_incluidos`) tem uma lista **fixa** de módulos. A regra nova é: o plano define **quantos** módulos opcionais o tenant pode ativar, e o próprio tenant escolhe quais — desde que respeite a cota.

### Estrutura nova de planos

Módulos `core` (Core, Catálogo, CRM, Corretores, Admin) ficam **sempre inclusos** em todos os planos e **não contam** na cota.

| Plano    | Preço/mês  | Cota de módulos opcionais |
|----------|-----------:|--------------------------:|
| Basic    |  R$ 99     | 3                         |
| Standard |  R$ 199    | 5                         |
| Pro      |  R$ 349    | 8                         |
| Business |  R$ 599    | Ilimitado (todos)         |

Módulos opcionais hoje: Portais, CMS, Custom Fields, Jurídico, Financeiro, White-label, Webhooks (e futuros).

### Mudanças no banco

- `plans.limites` ganha a chave **`modulos`** (número inteiro, ou `-1` = ilimitado).
- `plans.modulos_incluidos` deixa de ser usado como "lista permitida" e passa a representar apenas pré-seleção sugerida (opcional). A regra de acesso passa a olhar a cota.
- Função `public.tenant_modules_quota_ok(_tenant_id)` (SECURITY DEFINER): retorna a cota e quantos opcionais já estão ativos.
- **Trigger** `tenant_modules_enforce_quota` em `BEFORE INSERT OR UPDATE` de `public.tenant_modules`: bloqueia ativar um módulo opcional quando o tenant já atingiu a cota do plano. Core ignora a checagem.
- Reseed dos 4 planos (Basic/Standard/Pro/Business) com os preços e cotas acima.

### Mudanças na UI

**`/app/configuracoes/modulos` (tenant)**
- Substituir o bloqueio "Requer plano X" pela lógica de cota.
- Mostrar contador no topo: **"3 de 5 módulos ativos · Plano Standard"** com barra de progresso.
- Módulos opcionais ficam todos toggláveis; ao tentar ligar além do limite, mostra toast "Cota do plano atingida — faça upgrade".
- Módulos `core` continuam fixos e marcados como sempre inclusos.

**`/admin/planos` (super-admin)**
- Cards passam a destacar a **cota de módulos** (em vez de listar módulos fixos).
- Adicionar formulário inline para super-admin editar `nome`, `preco_mensal` e cota de módulos de cada plano.
- Botão "Novo plano" para criar planos adicionais com cota customizada.

### Diagrama da regra

```text
Plano  ─►  limites.modulos = N
Tenant ─►  pode ligar até N módulos opcionais
           + todos os módulos `core` (sempre)
           N = -1 ─► ilimitado (Business)
```

### Arquivos afetados

- **Migration nova**: ajuste de `plans.limites`, reseed dos 4 planos, função de cota e trigger em `tenant_modules`.
- **`src/routes/app.configuracoes.modulos.tsx`**: nova lógica de cota + contador + UX de upgrade.
- **`src/routes/admin.planos.tsx`**: cards focados em cota + edição inline + criação de novos planos.
- **`src/lib/format.ts`** (opcional): helper `formatQuota(n)` que devolve `"Ilimitado"` quando `-1`.

### Critérios de aceite

1. Tenant no plano Basic só consegue ativar 3 módulos opcionais; o 4º é bloqueado pelo banco e pela UI.
2. Tenant no Business consegue ativar todos os módulos.
3. Super-admin consegue editar o preço e a cota de cada plano e criar planos novos com cotas arbitrárias.
4. Módulos `core` permanecem sempre ativos e não contam na cota.
