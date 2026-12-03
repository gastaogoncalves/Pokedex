# Pokédex de Estudo: instruções para agentes de IA

App da prova final de Programação para Dispositivos Móveis (FATEC Mogi das Cruzes).
Ele responde **"qual pokémon vence esse tipo?"** com dados da [PokéAPI](https://pokeapi.co).
É uma SPA em JavaScript puro (ES Modules), empacotada com Vite e transformada em
app Android pelo Capacitor.

Este projeto **vale nota**. As regras abaixo vêm do PDF da prova e quebrar uma
delas tira pontos. Antes de mudar qualquer coisa, leia:

1. [`docs/PROVA.md`](docs/PROVA.md): o enunciado completo. **É a fonte da verdade.**
2. [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md): como o código está organizado e os contratos entre as camadas.
3. [`docs/DESIGN.md`](docs/DESIGN.md): tokens, componentes visuais e as regras de layout.
4. [`docs/specs/`](docs/specs/): o que cada função da api e cada tela precisa fazer.

## Comandos

```bash
npm install
npm run dev        # servidor de desenvolvimento (Vite, raiz em src/)
npm run lint       # ESLint: bloqueia fetch fora de servicos/api.js
npm run verificar  # confere as regras da prova (fetch, grid, cores, chaves)
npm run build      # gera dist/; rode antes de terminar qualquer tarefa
npm run android    # build + cap sync + abre o Android Studio
```

Uma tarefa só está pronta quando `npm run lint`, `npm run verificar` e
`npm run build` passam sem erro.

## Regras que não mudam (do PDF)

Cada regra tem o código da prova entre colchetes. Se um pedido conflitar com
uma delas, **pare e avise** em vez de seguir.

### API e dados
- **[A1]** `fetch` só existe em `src/js/servicos/api.js`. Nenhuma tela, componente
  ou outro serviço chama `fetch`. (Penalidade: P2 pela metade.)
- **[A2]** Toda chamada usa `async/await` e `try/catch`. A resposta da PokéAPI
  passa por uma função `converter*` antes de sair do `api.js`. **A tela nunca vê
  nomes de campo da API** (`sprites`, `damage_relations`, `base_stat`...).
- **[A3]** Toda tela que busca dados tem 4 estados: **carregando**, **erro** (com o
  botão "Tentar de novo"), **vazio** e **sem internet**.
- **[A4]** Toda função pública do `api.js` passa por `comCache`. Sem internet, a
  tela mostra o que estava guardado, com o aviso "dados de 14h32".
- **[A5]** Nenhuma chave de API, token ou `.env` com segredo. A PokéAPI é aberta.
  (Penalidade: P2 zerado.)

### Recurso nativo
- **[P5/P6]** Os favoritos ficam no **Capacitor Preferences** (`@capacitor/preferences`),
  em `servicos/favoritos.js`. Preferences usado só como cache **não conta**, então
  o cache continua no `localStorage` (`servicos/cache.js`).

### Layout
- **[L1]** Só Flexbox. **Nunca `display: grid`** nem `grid-*`. (Penalidade: P7 zerado.)
- **[L2]** Nenhum filho flex com `width` ou `height` fixos. Use `flex`, `min-width: 0`,
  `max-width` e `gap`.
- **[L3]** Cores só de `src/css/tokens.css`. Nos outros CSS, nada de `#hex`, `rgb()`,
  `hsl()` nem `oklch()` soltos: use `var(--cor-...)`. Cor nova vira token primeiro.
- **[L4]** Tudo funciona a **360 px** de largura, sem rolagem lateral.
- Sem framework de CSS ou JS (nada de React, Vue, Tailwind, Bootstrap, jQuery).
  **Não adicione dependências sem perguntar.**

### Estrutura e rotas
- **[P1]** O menu é gerado a partir de `rotas/rotas.js`. Tela nova entra **só** lá.
- **[P1]** Toda rota com parâmetro abre direto pela URL, inclusive depois de um F5
  (`#/detalhe/42`). Endereço desconhecido cai em `rotaNaoEncontrada`.
- Navegar é trocar `location.hash`. Nunca chame a função de outra tela.
- Uma pasta por tela em `src/js/paginas/<nome>/`, com `<nome>.js` e, se tiver,
  `<nome>.css` importado pelo próprio JS.

## Onde está cada coisa

```
src/
  index.html                 #app (telas), #menu (navbar), header .topo
  css/tokens.css             TODAS as cores, fontes, espaços e raios
  css/base.css, style.css    reset e classes globais (.tela, .botao, .menu...)
  js/main.js                 roteador: hashchange → rota → tela(contêiner, parametros)
  js/rotas/rotas.js          lista única de rotas (+ rotaNaoEncontrada)
  js/navbar/navbar.js        menu gerado da lista (itens com `menu: n`)
  js/servicos/api.js         ÚNICO arquivo com fetch; buscarJson, comCache, converter*
  js/servicos/cache.js       localStorage: guardar, ler, ultimaAtualizacao
  js/servicos/favoritos.js   Capacitor Preferences (a criar, POK-14)
  js/componentes/            elemento.js (criar), icone.js (lucide), arte-tipo.js
  js/efeitos/                transição de batalha, música, giro da pokébola
  js/util/formatar.js        formatarNumero, formatarNome, formatarHora, normalizarTexto
  js/paginas/<nome>/         uma pasta por tela
docs/                        prova, arquitetura, design e specs (leia antes)
.claude/skills/              receitas passo a passo (fonte)
.agents/skills/              cópia das receitas para Codex, Antigravity e outros
```

## Padrões de código

- Nomes em **português**, em camelCase (`buscarPokemon`, `converterTipo`, `estadoVazio`).
- Monte o DOM com `criar(tag, atributos, filhos)` de `componentes/elemento.js`.
  Texto vindo da API entra por `texto:` (vira `textContent`). **Não use `innerHTML`
  com dados de fora.**
- Ícones com `icone(Desenho)` de `componentes/icone.js` (lucide, importando só o ícone usado).
- CSS em BEM: `bloco__elemento--variacao`. O CSS da tela fica ao lado do JS dela.
- Toda tela recebe `(tela, parametros)`: `tela` é um `<section class="tela">` novo
  a cada navegação. Resposta atrasada de uma tela antiga cai num nó fora da página.
- Comentário só para explicar o **porquê** que o código não mostra.
- Sem TypeScript: o projeto é JS puro, por regra da disciplina.

## Receitas (skills)

Ficam em `.claude/skills/` (Claude Code) e numa cópia em `.agents/skills/`
(Codex, Antigravity e outros). **Edite só em `.claude/skills/`** e copie com
`cp -r .claude/skills/. .agents/skills/`; o `npm run verificar` acusa se as duas
ficarem diferentes.

| Skill | Quando usar |
|---|---|
| [`nova-tela`](.claude/skills/nova-tela/SKILL.md) | criar ou refazer uma tela (rota, 4 estados, CSS) |
| [`nova-funcao-api`](.claude/skills/nova-funcao-api/SKILL.md) | adicionar uma busca na PokéAPI (fetch + converter + cache) |
| [`verificar-regras`](.claude/skills/verificar-regras/SKILL.md) | conferir as regras da prova antes de commitar ou abrir PR |
| [`entregar-task`](.claude/skills/entregar-task/SKILL.md) | branch, Conventional Commits, PR e card do Linear |

## Fluxo de trabalho

- **Kanban:** Linear, time `POK`, projeto "Pokédex de Estudo — Prova final".
  Toda mudança nasce de uma issue (`POK-n`).
- **Branch:** `<tipo>/pok-n-descricao-curta`, com o mesmo tipo do commit principal
  (`feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`). Ex.:
  `feat/pok-12-vantagens-do-tipo`, `docs/pok-29-agents-e-skills`. O `pok-n` no
  nome liga o branch ao card do Linear; task com duas issues leva as duas
  (`feat/pok-12-pok-13-...`). Nasce sempre da `develop` atualizada.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/pt-br/)
  em português, com o escopo da pasta e o id da issue:
  `feat(api): adiciona buscarVantagens com damage_relations (POK-12)`.
  Tipos: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`.
- **PR** para `develop`, com o template de `.github/pull_request_template.md`
  preenchido. O outro integrante revisa.

### Autoria conta nota

A nota individual depende dos commits **de cada um**, em **pelo menos dois dias
diferentes** (PROVA §5). Por isso:
- Nunca mude `git config user.name/email` para outra pessoa nem use `--author` de outro integrante.
- Não faça commits que misturem o trabalho dos dois integrantes.
- Quem commita precisa saber explicar o código sem ler: na apresentação o
  professor pergunta sobre ele. Prefira código simples que a pessoa entenda.

| Integrante | GitHub | Parte |
|---|---|---|
| Danilo de Souza Martins | DanSmaR | camada de dados: `servicos/`, cache, favoritos (Preferences), Android, tela Sobre |
| Gastão Victor dos Santos Gonçalves | gastaogoncalves | telas, componente dos 4 estados, layout a 360 px |

## O que não inventar

- O PDF diz `[VERIFICAR: gerar o APK é obrigatório ou ponto extra]`. Decidimos
  deixar o APK fora do escopo. Não gere APK nem configure assinatura.
- As rotas `#/time` e `#/perfil` não estão nas 6 telas exigidas (POK-24). Não
  invista nelas sem a decisão registrada.
- Se o PDF não define algo, **pergunte** em vez de criar regra.
