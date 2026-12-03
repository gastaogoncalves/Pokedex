---
name: nova-tela
description: Cria ou refaz uma tela do app Pokédex (rota em rotas.js, pasta em paginas/, 4 estados, CSS em Flexbox com tokens). Use ao implementar Batalha, Resultados, Detalhe, Favoritos, Sobre ou qualquer tela nova.
---

# Nova tela

Antes de começar, leia a tela em [`docs/specs/telas.md`](../../../docs/specs/telas.md)
e as regras de [`docs/DESIGN.md`](../../../docs/DESIGN.md). Se a tela não estiver na
spec, **pergunte** antes de criar: o PDF só exige 6 telas.

## Passos

1. **Pasta e arquivos.** Crie `src/js/paginas/<nome>/<nome>.js` e, se precisar,
   `<nome>.css`. Importe o CSS no topo do JS: `import './<nome>.css';`.

2. **Função da tela.** Exporte `tela<Nome>(tela, parametros)`. `tela` é o
   `<section class="tela">` que o roteador criou; `parametros` vem da rota
   (`{ id }`, `{ tipo }`). Monte o DOM com `criar()` de `componentes/elemento.js`.

3. **Dados só pelo serviço.** Importe a função de `servicos/api.js` ou
   `servicos/favoritos.js`. **Nunca `fetch`** [A1], nunca leia campos crus da
   PokéAPI [A2]. Se a função de que você precisa não existe, use a skill
   `nova-funcao-api` ou peça a quem cuida da camada de dados.

4. **Os 4 estados** [A3], com o componente de estados (`componentes/estado.js`, POK-19):
   ```js
   async function carregar() {
     tela.replaceChildren(estadoCarregando('Carregando...'));
     try {
       const { dados, doCache, atualizadoEm } = await buscarAlgo(parametros.id);
       if (!dados || dados.length === 0) return tela.replaceChildren(estadoVazio(/* ... */));
       tela.replaceChildren(doCache ? avisoCache(atualizadoEm) : '', desenhar(dados));
     } catch (erro) {
       tela.replaceChildren(estadoErro(erro, carregar)); // decide erro, vazio ou sem internet por erro.tipo
     }
   }
   carregar();
   ```
   Se o componente ainda não existir, siga o padrão do `paginas/inicio/inicio.js`
   (que já trata carregando, erro, sem internet e cache) e avise que falta a POK-19.

5. **Rota.** Registre em `src/js/rotas/rotas.js`:
   `{ caminho: '/<nome>/:id', titulo: '<Título>', tela: tela<Nome> }`.
   Só ponha `menu` e `icone` se a tela entrar no menu (máximo 5 itens).

6. **CSS** (P7):
   - só `display: flex` [L1]; nada de `width`/`height` fixos em filhos flex [L2];
   - cores e espaços com `var(--...)` de `tokens.css` [L3]; cor nova vira token antes;
   - BEM: `.<nome>__elemento--variacao`;
   - `min-width: 0` em itens flex com texto longo, para não estourar os 360 px [L4].

7. **Texto de fora** (API, URL) entra por `texto:` no `criar()`, nunca por `innerHTML`.

8. **Teste à mão:**
   - abra a rota direto pela URL e dê **F5** [P1];
   - DevTools a **360 px**, sem rolagem lateral [L4];
   - provoque os 4 estados como em `docs/specs/telas.md` ("Como provocar cada estado").

9. Rode a skill `verificar-regras`.

## Pronto quando

- [ ] A rota abre pela URL e depois de um F5.
- [ ] Os 4 estados aparecem, e o aviso "dados de HHhMM" aparece quando veio do cache.
- [ ] `npm run lint`, `npm run verificar` e `npm run build` passam.
- [ ] Nenhum nome de campo da PokéAPI aparece na tela.
- [ ] A tabela de componentes do `docs/DESIGN.md` está atualizada, se você criou classe nova.
