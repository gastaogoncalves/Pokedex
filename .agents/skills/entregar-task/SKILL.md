---
name: entregar-task
description: Fluxo de entrega de uma issue do Linear (POK-n) — branch, Conventional Commits em português, PR com o template e atualização do card. Use ao começar ou terminar uma task do Kanban.
---

# Entregar uma task

Kanban: Linear, time **POK**, projeto "Pokédex de Estudo — Prova final".
Card concluído e commits em dias diferentes contam na nota individual (PROVA §5).

## Começar

1. Leia a issue (`POK-n`): critérios de aceite e "Agent notes".
2. Confira se é sua: o responsável no card precisa ser quem vai commitar.
3. O branch nasce **sempre** da `develop` atualizada e se chama
   `<tipo>/pok-n-descricao-curta`, com o mesmo tipo do commit principal (tabela abaixo):
   ```bash
   git fetch origin
   git switch develop && git pull
   git switch -c feat/pok-12-vantagens-do-tipo
   ```
   - Não use o nome que o Linear sugere (`<usuario>/pok-n-...`): o tipo no começo
     mostra o que o branch faz. O `pok-n` continua no nome para o Linear ligar o card.
   - Task com duas issues leva as duas: `feat/pok-12-pok-13-vantagens-e-pokemons-do-tipo`.
4. **Dependências:** se a task depende de outra que ainda está num PR aberto
   (não mesclado na `develop`), faça o merge do branch dela **depois** de criar o seu:
   ```bash
   gh pr list --state open                       # o PR da dependência ainda está aberto?
   git merge origin/<tipo>/pok-m-dependencia  # só se ainda não estiver na develop
   ```
   - Resolva os conflitos mantendo o que já está na `develop` **e** o que a dependência traz.
   - O PR continua apontando para a `develop` e diz no corpo de qual PR depende
     ("Depende do #n"). Peça para mesclar a dependência primeiro.
   - Se a dependência já foi mesclada, não faça merge: ela já veio com a `develop`.
5. Card → **In Progress**.

## Commitar

- Confira a autoria: `git config user.name` e `git config user.email` precisam
  ser **seus**. Nunca use `--author` de outra pessoa.
- Commits pequenos, um assunto por commit, no formato:
  ```
  <tipo>(<escopo>): <o que muda, no imperativo> (POK-n)
  ```
  | Tipo | Quando |
  |---|---|
  | `feat` | funcionalidade nova |
  | `fix` | correção de bug |
  | `refactor` | muda o código sem mudar o comportamento |
  | `style` | só CSS ou formatação |
  | `docs` | documentação, specs, AGENTS.md |
  | `test` | testes ou roteiros de teste |
  | `chore` | configuração, dependências, build |

  Escopos: `api`, `cache`, `favoritos`, `rotas`, `navbar`, `<nome-da-tela>`,
  `estado`, `css`, `android`, `docs`, `ia`.

  Exemplos:
  ```
  feat(api): adiciona buscarPokemon e converterPokemon (POK-11)
  feat(resultados): ordena e filtra a lista no app (POK-21)
  fix(cache): não guarda resposta 404 (POK-15)
  ```
- Se usou IA para gerar ou revisar o código, anote no corpo do commit (ajuda no Docs §9).
- Commite em **dias diferentes** ao longo da task, não tudo no último dia.

## Abrir o PR

1. Rode a skill `verificar-regras`.
2. `git push -u origin <branch>`.
3. Abra o PR para `develop` (`gh pr create --base develop`), nunca para a `main`.
   O título segue o mesmo formato do commit principal. Preencha `.github/pull_request_template.md`. Ponha `POK-n` no título ou no
   corpo para o Linear ligar o PR ao card.
4. Peça revisão ao outro integrante. O card fica em **In Progress** com o link do PR (o time POK não tem o status "In Review").

## Fechar

- Merge na `develop` depois da aprovação, e o card vai para **Done**.
- A `main` só recebe a `develop` quando o time fecha uma versão para entrega.
- Card concluído e atribuído a você é uma das três fontes da nota: não feche
  card de outra pessoa nem deixe o seu aberto depois do merge.
