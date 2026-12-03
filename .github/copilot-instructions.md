# Instruções para o GitHub Copilot

As instruções completas deste projeto estão em [`AGENTS.md`](../AGENTS.md), e o
enunciado da prova em [`docs/PROVA.md`](../docs/PROVA.md). Leia os dois antes de sugerir código.

Resumo das regras que tiram nota:

- `fetch` só em `src/js/servicos/api.js`. A resposta passa por uma função `converter*`.
- Toda tela que busca dados tem 4 estados: carregando, erro com "Tentar de novo", vazio e sem internet.
- Toda busca passa por `comCache`. Sem internet, mostrar "dados de HHhMM".
- Nenhuma chave de API no código.
- CSS só com Flexbox (nunca `display: grid`), cores só de `src/css/tokens.css` e funcionando a 360 px.
- JavaScript puro, sem framework. Nomes em português.
