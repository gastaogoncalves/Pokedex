# Spec: telas

As 6 telas exigidas pelo PDF (§2) e como nós as atendemos. Responsável: **Gastão**,
exceto Sobre (Danilo). Toda tela que busca dados tem os 4 estados [A3] e o aviso
de cache [A4].

## Mapa de telas

Esta tabela também vai para o Docs §2.

| # PDF | Rota | Tela | O que mostra | De onde vêm os dados | Issue |
|---|---|---|---|---|---|
| 1 Início | `#/` | Início | a pergunta, a busca por nome ou número e as sugestões | `buscarListaPokemon` | pronta |
| 2 Resultados | `#/enfrentar/:id` | Batalha | o adversário e os tipos que vencem ele (4×, 2×) | `buscarVantagens(id)` | POK-20 |
| 2 Resultados | `#/resultados/:tipo` | Resultados | os pokémons do tipo, com **ordenação e filtro feitos no app** | `buscarQuemVenceTipo(tipo)` vindo do Início; `buscarPokemonsDoTipo(tipo)` vindo da Batalha (a confirmar, ver abaixo) | POK-21 |
| 3 Detalhe | `#/detalhe/:id` | Detalhe | imagem, tipos, altura, peso, stats e o botão de favoritar | `buscarPokemon(id)` + `favoritos.js` | POK-22, POK-23 |
| 4 Favoritos | `#/favoritos` | Favoritos | os pokémons salvos no aparelho | `listarFavoritos()` (Preferences) | POK-23 |
| 5 Sobre | `#/sobre` | Sobre | a PokéAPI, o link e a hora da última atualização | `ultimaAtualizacao()` | POK-18 |
| 6 Inexistente | qualquer outra | Página não encontrada | aviso e o link para o Início | — | pronta |

Rotas fora do PDF: `#/time` e `#/perfil` (só esqueleto; destino decidido na POK-24).

## Fluxo principal (é o roteiro da apresentação)

```
Início ──busca/toque──▶ Batalha (#/enfrentar/6)
                           │ toca num tipo forte
                           ▼
                        Resultados (#/resultados/water) ──ordena/filtra no app
                           │ toca num pokémon
                           ▼
                        Detalhe (#/detalhe/9) ──♥──▶ Favoritos (Preferences)
```

## Critérios por tela

### Batalha: `#/enfrentar/:id`
- Cabeçalho: sprite, nome, `#006` e os chips de tipo do adversário.
- Lista de tipos fortes com o multiplicador, do maior para o menor; cada um é um link para `#/resultados/<chave>`.
- Lista vazia (adversário sem fraqueza ≥ 2×): estado vazio explicando isso.
- A música de batalha continua (`musica: true` na rota).
- Funciona depois de um F5.

### Resultados: `#/resultados/:tipo`
- **De onde vêm os dados** (proposta do Danilo; o Gastão confirma o uso final):
  - Vindo do **Início** (botão de tipo ou busca por nome de tipo), o tipo é o
    **adversário**: a tela responde "quem vence esse tipo?" com
    `buscarQuemVenceTipo(tipo)`. Cada pokémon traz `tipoForte` e `multiplicador`.
  - Vindo da **Batalha** (toque num tipo forte), o tipo é o **atacante**: a tela
    lista os pokémons dele com `buscarPokemonsDoTipo(tipo)`.
  - As duas origens usam a mesma rota hoje. Como a tela vai distinguir uma da
    outra (rota nova ou parâmetro) é decisão da POK-21.
- Título com o nome do tipo em português e o chip colorido.
- Controles: ordenar por **número** ou **nome**, e um campo de filtro por texto (com `normalizarTexto`).
- Ordenar e filtrar **não** chamam a API de novo (o PDF exige critério "feito no app").
- Filtro sem resultado: estado vazio com "Limpar filtro".
- Cada item abre `#/detalhe/<id>`.

### Detalhe: `#/detalhe/:id`
- Imagem oficial (com fallback para o sprite), nome, número, chips de tipo, altura em m e peso em kg.
- Stats com barras em Flexbox: largura proporcional via `flex-basis` ou `max-width` em %, nunca `width` fixo.
- Botão de favoritar (coração) com `aria-pressed`, refletindo `ehFavorito(id)`.
- id inexistente (`#/detalhe/99999`): estado vazio com o link para o Início.
- Funciona depois de um F5.

### Favoritos: `#/favoritos`
- Lista de `listarFavoritos()`, cada um abrindo o Detalhe.
- Lista vazia: "Você ainda não salvou nenhum pokémon" + o link para o Início.
- Funciona no modo avião (os dados ficam no aparelho).

### Sobre: `#/sobre`
- "Dados da PokéAPI", com o link `https://pokeapi.co`.
- "Última atualização: 14h32" (de `ultimaAtualizacao()`) ou "ainda sem dados".
- Uma frase sobre o recurso nativo: os favoritos ficam salvos no aparelho com o Capacitor Preferences.
- Não busca dados na rede, então não precisa dos 4 estados.

## Como provocar cada estado (Docs §5)

| Estado | Como provocar |
|---|---|
| Carregando | DevTools → Network → **Slow 3G** e abrir `#/detalhe/6` |
| Erro | DevTools → Network → **Block request domain** `pokeapi.co`, com internet ligada |
| Vazio | `#/detalhe/99999`, ou Favoritos sem nada salvo, ou um filtro sem resultado |
| Sem internet | DevTools → **Offline** (ou o modo avião no emulador) numa tela **nunca aberta** |
| Cache | abrir uma tela online, ir para Offline e dar F5: aparece "dados de 14h32" |

Prints a 360 px, com legenda.
