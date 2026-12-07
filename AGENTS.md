<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

# Elite Fight Club — Frontend

## Fontes e fluxo

- Consulte [PRODUCT_SPEC](../PRODUCT_SPEC.md), [ROADMAP](../ROADMAP.md) e [BACKLOG](../BACKLOG.md) vigentes antes de implementar regras de negócio. Use o PRODUCT_SPEC para regras aprovadas e o ROADMAP e BACKLOG para escopo, prioridade e dependências. Leve propostas, dúvidas e decisões pendentes à aprovação antes de tratá-las como regras.
- Consulte o [README](README.md), o [mapa da API](docs/API_INTEGRATION_MAP.md), o [plano de integração](docs/FRONTEND_INTEGRATION_PLAN.md) e os [contratos do backend](../elite-fight-club-backend/FRONTEND_READY.md) conforme o card.
- Trabalhe em um card por vez. Verifique o Git antes de editar, preserve alterações locais e solicite autorização para ampliar o escopo. Commits, pushes e merges exigem autorização explícita.
- Vincule implementação e testes ao card e à regra de negócio correspondente. Revise o próprio diff pelos sete critérios das instruções globais antes de concluir.

## Arquitetura e organização

- Preserve React, TypeScript, TanStack Start, Router e Query, e a organização em `src/routes`, `src/components`, `src/hooks` e `src/lib`. Separe apresentação, integração e estado. Reutilize componentes e evite duplicar regras de negócio do backend.
- Use a ferramenta responsável para atualizar arquivos gerados, como `src/routeTree.gen.ts`.

## Integração com o backend

- Confirme endpoints e campos contra os contratos reais e reutilize o cliente HTTP de `src/lib/api.ts`. Trate carregamento, erro, ausência de dados e sucesso.
- Identifique o modo demo e mantenha visíveis as lacunas de integração. Use mocks em cenários explícitos de teste ou demonstração. Ao adicionar chamadas em SSR, diferencie o endereço acessível pelo servidor daquele usado pelo navegador e trate a autorização no contexto da requisição.

## Autenticação e segurança

- Preserve o Firebase Authentication e o contexto de sessão existente. Isole o cache por identidade e academia quando aplicável. Cancele consultas e limpe dados privados ao trocar sessão.
- Preserve as permissões de ADMIN, PROFESSOR e ALUNO conforme o PRODUCT_SPEC. Use restrições visuais para orientar a interface e mantenha o backend como autoridade. Guarde credenciais fora do código e dos dados enviados ao navegador.

## Qualidade da interface

- Preserve a identidade visual do Elite e as telas fora do escopo do card. Garanta responsividade e acessibilidade, incluindo navegação por teclado e estados de foco.
- Evite ações duplicadas durante requisições e dê mensagens de erro compreensíveis e acionáveis.

## Validação

- Use Bun e respeite `bun.lock`. Execute `bun run lint`, `bun run typecheck`, `bun run build` e os testes relevantes com `bun run test`. Crie regressões quando necessário.
- Ao relatar o resultado, identifique telas integradas, parcialmente integradas, mock e placeholder conforme os fluxos verificados.
