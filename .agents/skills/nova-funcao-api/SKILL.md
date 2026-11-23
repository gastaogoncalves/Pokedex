---
name: nova-funcao-api
description: Adiciona uma busca na PokéAPI em servicos/api.js seguindo as regras A1, A2 e A4 da prova (buscarJson, função converter pura, comCache, ErroApi). Use para buscarPokemon, buscarTipo, buscarVantagens, buscarPokemonsDoTipo ou qualquer chamada nova.
---

# Nova função na api

Leia antes o contrato em [`docs/ARQUITETURA.md`](../../../docs/ARQUITETURA.md#contrato-do-apijs)
e a função em [`docs/specs/api.md`](../../../docs/specs/api.md). O formato de
`dados` que está na spec é o que as telas esperam: não mude sem atualizar a spec.

## Passos

1. **Confira o JSON real** antes de escrever o conversor: abra
   `https://pokeapi.co/api/v2/<endpoint>` (ou o Postman) e anote só os campos que
   a spec usa.

2. **Conversor puro e exportado** em `servicos/api.js` [A2]:
   ```js
   export function converterPokemon(json) {
     return {
       id: json.id,
       nome: formatarNome(json.name),
       chave: json.name,
       tipos: [...json.types].sort((a, b) => a.slot - b.slot).map((t) => tipoDoApp(t.type.name)),
       alturaM: json.height / 10,
       pesoKg: json.weight / 10,
       // ...
     };
   }
   ```
   - Sem `fetch`, sem DOM, sem `Date.now()`: recebe JSON e devolve objeto do app.
   - Nomes do app em português; a `chave` crua em inglês só para montar URLs e classes CSS.
   - Filtre ids acima de `ULTIMO_ID_BASE` (1025) em listas.

3. **Função pública** com cache [A4]:
   ```js
   export function buscarPokemon(id) {
     return comCache(`pokemon:${id}`, async () => converterPokemon(await buscarJson(`/pokemon/${id}`)));
   }
   ```
   - **Só `buscarJson` chama `fetch`** [A1]. Não crie outro `fetch`.
   - A chave do cache identifica a busca (`<assunto>:<parametro>`).
   - `comCache` já trata o 404 (sem cache) e transforma erro de conversão em `ErroApi('erro')`.

4. **Composição** (várias chamadas, como `buscarVantagens`): use `Promise.all`
   para as chamadas independentes e devolva `{ dados, doCache, atualizadoEm }`,
   com `doCache = algum.doCache` e `atualizadoEm` = o **menor** timestamp.

5. **Mensagens** de `ErroApi` em português, dizendo o que aconteceu
   ("Nenhum pokémon com esse número.").

6. **Teste rápido no console do navegador** (`npm run dev`):
   ```js
   const api = await import('/js/servicos/api.js');
   await api.buscarPokemon(6);     // dados no formato da spec
   await api.buscarPokemon(99999); // ErroApi tipo 'nao-encontrado'
   ```
   Depois: DevTools → Offline → chame de novo → `doCache: true`.
   Para `calcularVantagens`, confira a tabela de exemplos da spec (Charizard → Pedra 4×).

7. Atualize `docs/specs/api.md` se algo mudou e rode a skill `verificar-regras`.

## Pronto quando

- [ ] `grep -rn "fetch(" src` só mostra `servicos/api.js`.
- [ ] O retorno bate com a spec e nenhum campo cru da API vaza.
- [ ] Offline com cache devolve `doCache: true`; offline sem cache lança `sem-internet`.
- [ ] `npm run lint`, `npm run verificar` e `npm run build` passam.
