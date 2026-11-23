# Spec: camada de dados (`servicos/`)

Responsável: **Danilo**. Contrato geral em [`../ARQUITETURA.md`](../ARQUITETURA.md#contrato-do-apijs).
Toda função pública devolve `{ dados, doCache, atualizadoEm }` ou lança `ErroApi`.

## PokéAPI

- Base: `https://pokeapi.co/api/v2`. Aberta, **sem chave** [A5].
- Política de uso justo: sem limite de chamadas declarado, mas pede para guardar
  as respostas localmente. Nós guardamos (cache do app) e não fazemos chamadas em laço.
- Sprites: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{id}.png`.
- Limite do app: ids até **1025**. Acima disso são formas alternativas (megas,
  regionais) que repetiriam pokémons.
- Timeout do app: 10 s (`AbortSignal.timeout`).

| Endpoint | Usado por | Campos que importam |
|---|---|---|
| `GET /pokemon?limit=1025` | `buscarListaPokemon` | `results[].name`, `results[].url` |
| `GET /pokemon/{id ou nome}` | `buscarPokemon`, `buscarVantagens` | `id`, `name`, `types[].slot`, `types[].type.name`, `stats[].base_stat`, `stats[].stat.name`, `height` (dm), `weight` (hg), `sprites.other['official-artwork'].front_default` |
| `GET /type/{nome}` | `buscarTipo`, `buscarVantagens`, `buscarPokemonsDoTipo` | `name`, `damage_relations.double_damage_from[]`, `.half_damage_from[]`, `.no_damage_from[]`, `pokemon[].pokemon.{name,url}` |

## Funções

### `buscarListaPokemon()`: pronta
- Cache: `lista-pokemon`.
- `dados`: `[{ id, nome, chave, miniatura }]`, só ids ≤ 1025.
- Usada pela busca do Início (as sugestões filtram no app).

### `buscarPokemon(id)`: POK-11
- Cache: `pokemon:{id}`.
- `dados` (`converterPokemon`):
```js
{
  id: 6,
  nome: 'Charizard',          // formatarNome(name)
  chave: 'charizard',         // name cru, para montar URLs
  miniatura: '.../6.png',
  imagem: '...official-artwork/6.png', // se faltar, usa a miniatura
  tipos: [{ chave: 'fire', nome: 'Fogo' }, { chave: 'flying', nome: 'Voador' }], // ordem do slot
  alturaM: 1.7,               // height / 10
  pesoKg: 90.5,               // weight / 10
  stats: [{ chave: 'hp', nome: 'HP', valor: 78 }, ...],
}
```
- 404 → `ErroApi('nao-encontrado', 'Nenhum pokémon com esse número.')`.

### `buscarTipo(chave)`: POK-12
- Cache: `tipo:{chave}`.
- `dados` (`converterTipo`):
```js
{
  chave: 'fire', nome: 'Fogo',
  recebeDobro:  ['water', 'ground', 'rock'],   // double_damage_from
  recebeMetade: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'],
  recebeNada:   [],                            // no_damage_from
  pokemons: [{ id, nome, chave, miniatura }],  // só id ≤ 1025
}
```

### `calcularVantagens(tipos)`: POK-12, função pura
- Entrada: a lista de `dados` de `buscarTipo` para cada tipo do adversário.
- Para cada tipo atacante possível, começa em `1` e multiplica por **2** se ele
  está em `recebeDobro`, **0,5** se está em `recebeMetade` e **0** se está em
  `recebeNada`, para **cada** tipo do adversário.
- Saída: `[{ chave, nome, multiplicador }]`, só com `multiplicador >= 2`, do maior
  para o menor (empate: ordem alfabética do `nome`).
- **Exemplos para conferir** (use como teste manual):

| Adversário | Esperado |
|---|---|
| Charizard (fire/flying) | Pedra 4×, Água 2×, Elétrico 2× (Terra 0× some) |
| Gyarados (water/flying) | Elétrico 4×, Pedra 2× |
| Bulbasaur (grass/poison) | Fogo 2×, Gelo 2×, Voador 2×, Psíquico 2× |
| Pikachu (electric) | Terra 2× |

### `buscarVantagens(id)`: POK-12
- Busca o pokémon e depois `/type/{chave}` de cada tipo dele (em paralelo,
  `Promise.all`), e chama `calcularVantagens`.
- `dados`: `{ adversario: <dados de buscarPokemon>, vantagens: [...] }`.
- `doCache` é `true` se **qualquer** parte veio do cache; `atualizadoEm` é a
  **mais antiga** das partes (para o aviso não mentir sobre a idade dos dados).

### `buscarPokemonsDoTipo(chave)`: POK-13
- Reaproveita `buscarTipo(chave)` e devolve `dados: tipo.pokemons`.
- Lista vazia volta como `[]`. A tela mostra o estado vazio.

### `textoDoCache(atualizadoEm)`: POK-15
- Devolve `"dados de 14h32"` (ou `"dados de 21/11 às 14h32"` se não for de hoje),
  usando `formatarHora`. É o texto do aviso de cache em todas as telas.

## `servicos/favoritos.js`: POK-14

Recurso nativo do app [P5/P6]. Usa `Preferences` de `@capacitor/preferences`
(no navegador ele cai no `localStorage` sozinho; no Android usa o
SharedPreferences).

| Função | Retorno |
|---|---|
| `listarFavoritos()` | `Promise<[{ id, nome, miniatura, tipos }]>`, mais recente primeiro |
| `ehFavorito(id)` | `Promise<boolean>` |
| `adicionarFavorito(pokemon)` | `Promise<void>`; ignora se já existe |
| `removerFavorito(id)` | `Promise<void>` |
| `alternarFavorito(pokemon)` | `Promise<boolean>` (o novo estado) |

- Chave única `favoritos`, com o valor `JSON.stringify(lista)`.
- JSON inválido ou falha do plugin: `listarFavoritos` devolve `[]` e loga no
  console. **O app não quebra** (PDF §8: "negamos a permissão... e o app continuou").
- O Preferences não pede permissão ao usuário. Isso vai explicado no Docs §4.

## `servicos/cache.js`: pronto

`guardar(chave, dados)`, `ler(chave)` e `ultimaAtualizacao()`. As chaves ganham
o prefixo `cache:`. Erros de cota são engolidos (o app segue sem guardar).
