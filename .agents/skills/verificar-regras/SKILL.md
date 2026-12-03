---
name: verificar-regras
description: Confere as regras da prova final (A1–A5, L1–L4, P1–P7 e o checklist da seção 8) antes de commitar, abrir PR ou dizer que uma tarefa terminou. Use sempre ao fim de uma mudança no app.
---

# Verificar as regras da prova

A fonte é [`docs/PROVA.md`](../../../docs/PROVA.md). Algumas regras o script confere
sozinho; outras precisam de olho humano.

## 1. Automático

```bash
npm run lint        # ESLint: fetch fora do api.js vira erro
npm run verificar   # A1 fetch, A5 chaves, L1 grid, L3 cores, sem framework
npm run build       # o projeto precisa compilar (penalidade: avaliado só pela leitura)
```

Se qualquer um falhar, **corrija antes de seguir**. Não desligue regra do ESLint
nem edite `scripts/verificar-regras.mjs` para passar.

## 2. Revisão do diff

Leia `git diff develop...` e confira:

| Regra | Pergunta |
|---|---|
| A2 | Algum arquivo fora do `api.js` usa nome de campo da PokéAPI (`sprites`, `types[].type`, `base_stat`, `damage_relations`, `results`)? |
| A2 | Toda chamada nova tem `try/catch` em quem chama (a tela) e passa por `converter*`? |
| A3 | Toda tela que busca dados tem carregando, erro com "Tentar de novo", vazio e sem internet? |
| A4 | A função nova passa por `comCache`? A tela mostra "dados de HHhMM" quando `doCache`? |
| P1 | Rota nova está em `rotas.js`? Abre pela URL e depois de um F5? |
| P5/P6 | Favoritos continuam no Capacitor Preferences (não no `localStorage`)? |
| L2 | Algum filho flex ganhou `width`/`height` fixos? |
| L4 | Algo pode estourar 360 px (texto longo sem `min-width: 0`, imagem sem `max-width`)? |
| Autoria | `git log --format='%an <%ae>' develop..` mostra só quem fez o trabalho? |

## 3. Antes da entrega (PDF §8)

Na véspera, rode o checklist completo da seção 8 de `docs/PROVA.md`:
clonar numa pasta limpa, `npm install && npm run dev`, modo avião, F5 no detalhe
e numa rota inexistente, recurso nativo falhando, 360 px.

## Como relatar

Diga o que passou, o que falhou (arquivo:linha e a regra) e o que precisa ser
conferido à mão. Nunca diga "tudo certo" sem ter rodado os três comandos.
