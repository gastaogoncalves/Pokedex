# Arquitetura

Como o código está organizado e os **contratos** entre as camadas. As regras
vêm de [`PROVA.md`](PROVA.md); os códigos entre colchetes (A1, P3...) apontam
para ela.

## Camadas

```
 tela (paginas/)  ──pede──▶  serviço (servicos/api.js, favoritos.js)  ──fetch──▶  PokéAPI
       │                              │
       │ usa                          └── guarda/lê ──▶ cache.js (localStorage)
       ▼                                                favoritos.js (Capacitor Preferences)
 componentes/ + util/
```

A dependência só desce: tela → serviço → rede ou armazenamento. **Serviço
nunca mexe no DOM; tela nunca chama `fetch`** [A1].

| Camada | Pode | Não pode |
|---|---|---|
| `paginas/` | montar DOM, ligar eventos, chamar serviços, trocar `location.hash` | `fetch`, ler campos crus da API, `localStorage` direto |
| `componentes/` | devolver elementos prontos a partir de dados do app | chamar serviços |
| `servicos/api.js` | `fetch`, converter, guardar no cache | tocar no DOM |
| `servicos/cache.js` | `localStorage` | `fetch` |
| `servicos/favoritos.js` | `@capacitor/preferences` | `fetch`, DOM |
| `util/` | funções puras (formatar, normalizar, nomes de tipo) | efeitos colaterais |

## Roteador (`main.js`)

1. `hashchange` (e a carga inicial) lê `location.hash` sem o `#`. Vazio vira `/`.
2. `rotas.find(...)` compara cada `caminho` da lista, parte por parte;
   `:nome` captura um parâmetro (`/detalhe/:id` → `{ id: '42' }`).
3. Nenhuma rota casou: usa `rotaNaoEncontrada` [P1].
4. Cria um `<section class="tela">` **novo**, troca o conteúdo de `#app`, ajusta o
   título, marca o item do menu e chama `rota.tela(tela, parametros)`.

Como cada navegação cria um contêiner novo, uma resposta que chega depois de o
usuário sair da tela é desenhada num nó fora da página e some. Não é preciso
checar "saiu da tela" depois de cada `await`.

### Formato de uma rota (`rotas/rotas.js`)

```js
{ caminho: '/detalhe/:id', titulo: 'Detalhe', tela: telaDetalhe }
{ caminho: '/favoritos', titulo: 'Favoritos', icone: Heart, menu: 2, tela: telaFavoritos }
```

| Campo | Para quê |
|---|---|
| `caminho` | o endereço depois do `#`; `:param` vira parâmetro |
| `titulo` | `document.title` e o rótulo no menu |
| `tela` | `function (tela, parametros)` que desenha |
| `menu` | (opcional) posição no menu; sem ele, a rota só abre por link |
| `icone` | (opcional) ícone do lucide no menu |
| `destaque` | (opcional) o botão central da pokébola |
| `musica` | (opcional) mantém a música de batalha tocando |

## Contrato do `api.js`

Toda função pública:

1. É `async` e chama `buscarJson(caminho)`, que é o **único `fetch`** [A1].
2. Converte a resposta com uma função `converter*` pura e exportada [A2].
3. Passa por `comCache(chave, buscar)` [A4] e devolve:

```js
{ dados, doCache, atualizadoEm }
// dados        objeto ou lista no formato do app (nunca o JSON cru)
// doCache      true quando veio do localStorage porque a rede falhou
// atualizadoEm timestamp (ms) de quando a resposta foi buscada
```

4. Em falha sem cache, **lança `ErroApi`**, com `tipo` e `message`:

| `erro.tipo` | Quando | Estado na tela [A3] |
|---|---|---|
| `sem-internet` | o `fetch` falhou e `navigator.onLine === false` | sem internet + "Tentar de novo" |
| `erro` | timeout (10 s), HTTP ≠ 2xx, JSON inesperado | erro + "Tentar de novo" |
| `nao-encontrado` | HTTP 404 (não usa cache) | vazio, com saída para o Início |

A mensagem de `ErroApi` já está em português e pode ir direto para a tela.

As funções e os formatos de cada uma estão em [`specs/api.md`](specs/api.md).

### Por que `cache: 'no-store'`

Sem ele, o navegador reaproveita o cache HTTP da PokéAPI (24 h) e o modo avião
nunca chega ao cache do app. O PDF exige mostrar **o cache do app** com a hora [A4, P4].

## Padrão de uma tela que busca dados

```js
import './detalhe.css';
import { criar } from '../../componentes/elemento.js';
import { buscarPokemon } from '../../servicos/api.js';
import { estadoCarregando, estadoErro, avisoCache } from '../../componentes/estado.js';

export function telaDetalhe(tela, { id }) {
  async function carregar() {
    tela.replaceChildren(estadoCarregando('Carregando o pokémon...'));
    try {
      const { dados, doCache, atualizadoEm } = await buscarPokemon(id);
      tela.replaceChildren(
        doCache ? avisoCache(atualizadoEm) : '',
        desenhar(dados),
      );
    } catch (erro) {
      // estadoErro decide entre erro, vazio e sem internet pelo erro.tipo
      tela.replaceChildren(estadoErro(erro, carregar));
    }
  }
  carregar();
}
```

Os nomes exatos do componente de estados são definidos na POK-19. Atualize este
exemplo quando ele existir.

## Armazenamento no aparelho

| O quê | Onde | Chave | Por quê |
|---|---|---|---|
| Última resposta de cada busca | `localStorage` (`cache.js`) | `cache:<chave>` | [A4]; síncrono e simples |
| Hora da última resposta | `localStorage` | `cache-ultima-atualizacao` | tela Sobre |
| Favoritos | Capacitor Preferences (`favoritos.js`) | `favoritos` | [P5/P6]: é o recurso nativo |
| Som ligado/desligado | `localStorage` (`efeitos/musica.js`) | — | preferência visual |

## Android

`capacitor.config.json` aponta `webDir: "dist"`. Fluxo: `npm run build` →
`npx cap sync android` → abrir no Android Studio e rodar no emulador. A pasta
`android/` é versionada. **Não geramos APK** (decisão do grupo, ver `PROVA.md`).
