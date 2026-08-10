# AGENTS.md - Diretrizes de Engenharia e Qualidade

Este documento dita as regras de arquitetura, fluxo de trabalho e padrões de qualidade para qualquer Agente de IA ou Desenvolvedor atuando neste repositório. O descumprimento destas regras invalida qualquer Pull Request.

## 1. Fluxo de Trabalho (Workflow)
- **Issue First:** Toda tarefa (Correção, Melhoria, Nova Função, Refatoração ou Configuração) DEVE iniciar com a criação de uma Issue detalhada no GitHub.
- **Branches:** Trabalhe sempre em branches derivadas da `main` com o padrão `[tipo]/[numero-da-issue]-[descricao-curta]` (ex: `feat/12-skeleton-components`).
- **Pull Requests (PRs):** O merge na branch principal só ocorre via PR. A descrição do PR DEVE linkar a Issue usando `Closes #X`.
- **Code Review:** Revisão de segurança e arquitetura é mandatória antes do merge.

## 2. UI/UX & Motion Principles
- Baseado nos princípios de `github.com/kylezantos/design-principles`.
- **Skeletons:** Todo fetch de dados, lista ou renderização condicional pesada DEVE exibir um Skeleton Screen durante o carregamento.
- **Lazy Loading:** Imagens, rotas (code-splitting) e componentes não-críticos (ex: modais, chat) devem ser lazy-loaded.
- **Smooth Animations:** Use transições suaves de entrada/saída. Evite *Cumulative Layout Shift (CLS)*. O feedback de progresso deve ser fluido.

## 3. Esteira de Qualidade (CI/CD Quality Gate)
O PR só pode ser merged se a pipeline passar pelos seguintes gates:
- **Lint & Formatação:** `Biome` (padrão único de estilo).
- **Commits:** `Commitlint` para garantir Conventional Commits.
- **Dead Code:** `Knip` para detectar arquivos e exports não utilizados.
- **Mutation Testing:** `Stryker` para validar a eficácia dos testes unitários.
- **Arquitetura:** `arch-contract` (testes de fronteira e dependências proibidas).

## 4. Testes
- **Unitários & Integração:** Cobertura mínima validada pelo `Codecov`.
- **E2E:** `Playwright` para fluxos críticos de usuário e `Endtest` para automação assistida por IA.

## 5. Observabilidade e Operação
- **Erros e Performance:** Integração com `Sentry`, `Datadog` e `New Relic`.
- **Telemetria:** `OpenTelemetry` para rastreamento distribuído (tracing).
- **Segurança:** Rate limit em todas as rotas públicas, separação rígida (CORS/CSP) entre Frontend e Backend.
- **Legal:** Exigir aceitação de Termos de Uso e Política de Privacidade revisados juridicamente.
- **Performance Budget:** Bloquear merges que excedam o budget de JS/CSS configurado.

## 6. Arquitetura
- **Evitar Overengineering:** Soluções diretas para problemas atuais.
- **Componentização:** Componentes UI devem ser isolados e reutilizáveis desde o dia 1.
- **DRY com Critério:** Não crie abstrações genéricas prematuras. Duplique código duas vezes antes de abstrair na terceira (Rule of Three).
- **Sem Re-invenção:** Verifique a lib de componentes interna antes de criar novos botões, inputs ou modais.