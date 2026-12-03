# Design

Regras visuais do app. As de layout vêm do PDF (L1–L4, critério **P7**, 6
pontos) e quebrá-las zera ou reduz a nota.

## Regras de layout (PDF)

| Regra | O que fazer | O que nunca fazer |
|---|---|---|
| **L1** Flexbox | `display: flex`, `flex-direction`, `gap`, `flex-wrap` | `display: grid`, `grid-template-*`, `grid-area` (**P7 zerado**) |
| **L2** Sem tamanho fixo em filho flex | `flex: 1`, `min-width: 0`, `max-width`, `aspect-ratio` | `width: 120px` ou `height: 80px` num item dentro de um flex |
| **L3** Cores só de `tokens.css` | `color: var(--cor-texto)` | `#c62828`, `rgb()`, `rgba()`, `hsl()`, `oklch()`, `white`, `black` fora de `tokens.css` |
| **L4** 360 px | testar no DevTools a 360 px, sem barra de rolagem horizontal | textos e imagens que estouram a largura |

Ícones e imagens podem ter tamanho fixo em `em` ou com `max-width`. O que a L2
proíbe é travar a largura ou a altura de um **item flex**.

Também proibido: framework de CSS (Tailwind, Bootstrap) e de JS.

## Tokens (`src/css/tokens.css`)

Toda cor, fonte, espaço e raio sai daqui. Precisa de uma cor nova? Crie o token
primeiro, com nome de **função** (`--cor-aviso-fundo`), não de aparência (`--amarelo`).

| Grupo | Tokens |
|---|---|
| Base | `--cor-fundo`, `--cor-superficie`, `--cor-superficie-suave`, `--cor-borda`, `--cor-sombra` |
| Texto | `--cor-texto`, `--cor-texto-suave` |
| Marca | `--cor-primaria` (vermelho Pokédex), `--cor-sobre-primaria`, `--cor-foco` |
| Estados | `--cor-erro`, `--cor-aviso-fundo`, `--cor-aviso-texto` |
| Pokébola e transição | `--pokebola-*`, `--cor-transicao`, `--cor-flash`, `--cor-giro-*` |
| Fonte | `--fonte` (Poppins), `--texto-p` 14px, `--texto-m` 16px, `--texto-g` 20px, `--texto-gg` 24px, `--texto-ggg` 32px |
| Espaço | `--esp-1` 4px · `--esp-2` 8px · `--esp-3` 12px · `--esp-4` 16px · `--esp-5` 24px · `--esp-6` 32px |
| Raio | `--raio-p`, `--raio-m`, `--raio-g`, `--raio-total` |
| Largura | `--largura-conteudo` 40rem (o conteúdo centraliza acima disso) |

### Cores dos tipos de pokémon

As telas Batalha, Resultados e Detalhe mostram chips de tipo. Cada tipo ganha um
token `--tipo-<nome-em-ingles>` em `tokens.css` (por exemplo `--tipo-fire`,
`--tipo-water`), e o CSS usa `var(--tipo-fire)`. O nome em inglês é a `chave`
que o `api.js` devolve; o rótulo em português vem de `util/`.

## Estrutura da página

```
header.topo          sticky no topo, fundo --cor-primaria, marca + botão de som
main#app.conteudo    flex: 1; uma section.tela por navegação (max-width 40rem)
nav#menu.menu        sticky embaixo; itens flex: 1; pokébola central em destaque
```

## Componentes visuais

| Componente | Classe | Uso |
|---|---|---|
| Tela | `.tela`, `.tela__titulo`, `.tela__subtitulo` | contêiner de cada rota (coluna com `gap`) |
| Botão | `.botao` | ação principal; **uma por tela** |
| Cartão de busca | `.busca`, `.busca__linha`, `.busca__campo` | formulário do Início |
| Sugestão / item de lista | `.sugestao`, `.sugestao__imagem`, `.sugestao__nome`, `.sugestao__numero` | linha com sprite, nome e número |
| Estados (POK-19) | `.estado`, `.estado--carregando`, `--erro`, `--vazio`, `--sem-internet` | os 4 estados [A3] |
| Aviso de cache | `.aviso-cache` | faixa "dados de 14h32" com `--cor-aviso-*` |
| Chip de tipo | `.tipo`, `.tipo--<chave>` | tipo do pokémon com a cor do token |
| Cartão Sobre | `.sobre__cartao`, `.sobre__titulo`, `.sobre__texto`, `.sobre__atualizacao`, `.sobre__link` | blocos informativos da tela Sobre |

Ao criar um componente novo, registre a classe nesta tabela.

## Texto e tom

- Português do Brasil, frases curtas, falando com quem joga ("Toque no pokémon que você vai enfrentar").
- Erros dizem **o que aconteceu e o que fazer**: "Sem internet para carregar os pokémons. Tentar de novo".
- Aviso de cache no formato do PDF: **"dados de 14h32"** (use `formatarHora`).
- Números de pokémon com `formatarNumero` (`#006`), nomes com `formatarNome`.

## Acessibilidade

- Todo botão só com ícone tem `aria-label`.
- Ícone decorativo tem `aria-hidden="true"` (o helper `icone()` já faz).
- Mensagem que muda sozinha (estado, erro) fica em `role="status"` ou `role="alert"`.
- Foco visível vem de `base.css` (`:focus-visible`). Não remova.
- Animações respeitam `prefers-reduced-motion` (como a transição de batalha já faz).

## Como conferir

```bash
npm run verificar      # acha grid, cores soltas, fetch fora do api.js e chaves
```

No navegador: DevTools → modo dispositivo → **360 × 740** → percorra todas as
telas e confira que não aparece rolagem lateral.
