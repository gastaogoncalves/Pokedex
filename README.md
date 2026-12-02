# Pokédex de Estudo

Qual pokémon vence esse tipo? App da prova final de Programação para Dispositivos Móveis, FATEC Mogi das Cruzes, com dados da [PokéAPI](https://pokeapi.co).

## Como rodar

```bash
npm install
npm run dev
```

### No emulador Android

Requer o Android Studio instalado com um emulador configurado (AVD):

```bash
npm install
npm run android
```

O script gera o build em `dist/`, sincroniza com o projeto em `android/` (`npx cap sync android`) e abre o Android Studio. Basta clicar em **Run** para rodar no emulador. (Gerar APK está fora do escopo da entrega.)

## Scripts

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção em `dist/`
- `npm run lint`: ESLint
- `npm run verificar`: confere as regras da prova (fetch só no `api.js`, sem grid, cores só de tokens, sem chave de API)
- `npm run android`: build, sync e abre o projeto Android

## Documentação

| Arquivo | O que tem |
|---|---|
| [`docs/PROVA.md`](docs/PROVA.md) | o enunciado da prova (fonte da verdade) e as decisões do grupo |
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | camadas, roteador, contrato do `api.js`, armazenamento |
| [`docs/DESIGN.md`](docs/DESIGN.md) | regras de layout L1–L4, tokens e componentes |
| [`docs/specs/api.md`](docs/specs/api.md) | cada função da camada de dados e o formato que devolve |
| [`docs/specs/telas.md`](docs/specs/telas.md) | mapa de telas, critérios e como provocar os 4 estados |

## Desenvolvimento com IA

O repositório traz contexto para agentes de IA não perderem as regras da prova:

- [`AGENTS.md`](AGENTS.md): instruções para qualquer agente (Codex, Copilot, Cursor...). O [`CLAUDE.md`](CLAUDE.md) importa ele para o Claude Code.
- [`.claude/skills/`](.claude/skills/): receitas `nova-tela`, `nova-funcao-api`, `verificar-regras` e `entregar-task`, com uma cópia em [`.agents/skills/`](.agents/skills/) para Codex e Antigravity.
- [`.github/copilot-instructions.md`](.github/copilot-instructions.md): resumo para o GitHub Copilot.

## Equipe

| Integrante | GitHub |
|---|---|
| Danilo de Souza Martins | [DanSmaR](https://github.com/DanSmaR) |
| Gastão Victor dos Santos Gonçalves | [gastaogoncalves](https://github.com/gastaogoncalves) |

Kanban: [Linear, projeto Pokédex de Estudo](https://linear.app/pokedex-mobile-web/project/pokedex-de-estudo-prova-final-d2667cb28e56)
