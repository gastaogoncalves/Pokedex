# Prova final · O app conversa com o mundo

> **Fonte da verdade.** Transcrição do PDF da prova (FATEC Mogi das Cruzes, ADS,
> Programação para Dispositivos Móveis, Prof. Rodrigo dos Santos Faustino).
> Se algum outro arquivo do repositório discordar deste, **este vence**.
> Não edite o conteúdo: só a seção "Decisões do grupo", no fim.

No Desafio 1 o app vivia de dados mockados. Agora ele busca os dados numa API
pública de verdade, trata o que acontece quando ela demora, falha ou a internet
cai, e usa um recurso do celular pelo Capacitor. O esqueleto continua o do
KiOferta. Junto vai um documento no Google Docs e uma apresentação com o app
rodando, que agora vale nota.

## 1. O que entregar e quando

Grupos de 3 a 4 pessoas, tema sorteado em aula. Um repositório por grupo na
organização do GitHub, com Kanban. Cada etapa é conferida na data: o que não
estiver no repositório ou no Docs naquele dia não conta para a etapa.

| Etapa | O que precisa existir |
|---|---|
| E1 · Esqueleto | Docs com capa e identificação; a pergunta que o app responde; o esqueleto rodando com as rotas e o menu; a API testada no Postman, com o print da resposta no Docs |
| E2 · Dados reais | busca, resultados e detalhe vindo da API, com os estados carregando, erro e vazio |
| E3 · App completo | cache, recurso nativo, favoritos e o documento completo |
| Apresentação (03/12) | 10 minutos por grupo, app rodando a 360 px, e uma pergunta para cada integrante |

As três partes da nota: o app (50 pontos), o documento (30) e a apresentação (20).

## 2. O que o app precisa ter

A estrutura é a do Desafio 1, com uma troca: a pasta `dadosMockados/` sai e
entra `servicos/`.

```
src/
  index.html              uma página só, com #app e o menu
  css/                    tokens.css, base.css, style.css
  js/
    main.js               roteador: hashchange, find na lista de rotas
    rotas/rotas.js        a lista única de telas
    navbar/navbar.js      o menu gerado a partir da lista
    servicos/api.js       o único arquivo com fetch
    servicos/cache.js     guarda e devolve a última resposta
    paginas/              uma pasta por tela, com o CSS dela
```

### As seis telas

| Tela | O que faz |
|---|---|
| 1 · Início | a pergunta do app e o campo de busca (ou o botão que usa o recurso nativo) |
| 2 · Resultados | a lista que veio da API, com um critério de ordenação ou filtro feito no app |
| 3 · Detalhe | um item escolhido, aberto pelo id na rota (`#/detalhe/42`), mesmo depois de F5 |
| 4 · Favoritos | os itens que o usuário salvou, guardados no aparelho |
| 5 · Sobre | de onde vêm os dados, o link da API e a hora da última atualização |
| 6 · Rota inexistente | qualquer endereço que não existe cai aqui, com saída para o início |

### Regras do consumo da API

- **A1.** Todo fetch mora em `servicos/api.js`. Nenhuma tela chama fetch.
- **A2.** `async`, `await` e `try/catch` em toda chamada. A resposta passa por
  uma função que a converte para o formato do app antes de chegar à tela: a
  tela não conhece os nomes de campo da API.
- **A3.** Quatro estados em toda tela que busca dados: carregando, erro (com
  botão "tentar de novo"), vazio e sem internet.
- **A4.** A última resposta de cada busca fica guardada. Sem internet, o app
  mostra o que guardou com o aviso "dados de 14h32".
- **A5.** Nenhuma chave de API no código: só APIs abertas, como as da lista do
  sorteio.

**Recurso nativo.** Um entre Geolocation, Camera, Share e Preferences, do
Capacitor, servindo à pergunta do tema. Preferences conta quando guarda os
favoritos; usada só como cache, não conta. O app roda num celular ou emulador
Android pelo Capacitor. [VERIFICAR: gerar o APK é obrigatório ou ponto extra]

**Layout.** As regras L1 a L4 do Desafio 1 continuam: tudo em Flexbox (nada de
`display: grid`), nenhum filho flex com largura ou altura fixa, cores só de
`tokens.css` e tudo funcionando a 360 px sem rolagem lateral. Sem framework de
CSS ou de JavaScript.

## 3. Os temas do sorteio

Cada grupo escolhe um tema. **O nosso é o 12:**

| Tema | A pergunta do app | API | Recurso nativo sugerido |
|---|---|---|---|
| 12 · Pokédex de estudo | qual pokémon vence esse tipo? | PokéAPI | Preferences |

O grupo pode trocar o recurso nativo por outro da lista, desde que explique no
documento por que ele serve à pergunta.

## 4. O documento no Google Docs

O documento substitui o relatório em PDF do Desafio 1. O professor cria um
Google Docs para cada grupo e compartilha com cada integrante; o link fica no
projeto do grupo, na organização do GitHub.

- Cada integrante escreve logado na própria conta. Texto escrito por um e colado
  por outro conta para quem colou.
- Não façam cópia nem comecem outro documento: a cópia perde o histórico.
- Padrão Fatec: capa, sumário automático, tópicos numerados e referências.
- Código e JSON entram como texto, em bloco de código, nunca como print. Prints
  só das telas, a 360 px, com legenda.

**Tabela de identificação** (logo depois da capa):

| Conta Google logada | Usuário do GitHub | Nome e sobrenome no SIGA |
|---|---|---|
| faustinopsy | faustinopsy | Rodrigo Faustino |

### Estrutura obrigatória

1. **O problema e quem usa:** a pergunta que o app responde e três situações de uso.
2. **Mapa de telas:** tabela com rota (`#/...`), tela, o que ela mostra e de onde vêm os dados.
3. **A API:** os endereços usados, um exemplo de resposta (resumido, em texto),
   a função que converte a resposta para o formato do app e os limites da API
   (quantas chamadas, o que acontece quando falha).
4. **O recurso nativo:** qual, por que serve à pergunta e o que o app faz quando
   o usuário nega a permissão.
5. **Testes de falha:** os prints dos quatro estados (carregando, erro, vazio,
   sem internet) e de como foram provocados.
6. **Três decisões e um descartado:** como no Desafio 1.
7. **Organização da equipe:** link do Kanban e tabela "integrante → telas,
   arquivos e seções do documento".
8. **Duas dificuldades reais:** o erro, o que vocês acharam que era e o que era de fato.
9. **Uso de IA:** onde usaram, para quê e o que mudaram no que a ferramenta
   devolveu. Usar não tira nota; esconder tira.
10. **O que ficou de fora, Conclusão e Referências** (a documentação da API e do
    Capacitor, no mínimo).

## 5. Apresentação e nota individual

A apresentação tem 10 minutos, com o app rodando a 360 px (ou no celular
espelhado). Sem slides. Todos falam:

1. A pergunta do app (1 minuto).
2. O fluxo: buscar, abrir um detalhe, salvar um favorito, usar o recurso nativo (3 minutos).
3. A falha: ligar o modo avião e mostrar o aviso e o cache (2 minutos).
4. O código: `api.js`, a função que converte a resposta e os estados, explicados
   por quem escreveu (4 minutos).

No fim, o professor faz uma pergunta a cada integrante sobre a parte que o
histórico mostra que ele fez.

**A nota individual.** A nota do grupo é multiplicada por um fator que depende
de três fontes: o histórico do Google Docs, os commits no GitHub e os cards
concluídos no Kanban.

| Situação do integrante | Fator |
|---|---|
| aparece em 2 ou 3 fontes e responde à pergunta sobre a própria parte | 1,0 |
| aparece em 1 fonte e responde | 0,85 |
| não aparece em nenhuma fonte, mas explica a própria parte | 0,7 |
| não consegue explicar a parte que o grupo atribuiu a ele | 0,5 |
| não aparece em nenhuma fonte e falta à apresentação sem justificativa | 0 |

Aparecer numa fonte quer dizer: escreveu uma parte do documento atribuída a ele;
fez commits com código em pelo menos dois dias diferentes; ou tem um card
atribuído e concluído. Se o histórico mostrar que a parte de um foi escrita na
conta de outro, ela conta para quem escreveu.

## 6. Rubrica (100 pontos)

| Parte | Critério | Pontos |
|---|---|---|
| App | **P1** Estrutura e rotas: menu gerado, F5 no detalhe, rota inexistente | 8 |
| | **P2** Consumo da API isolado em `api.js` e resposta convertida (A1, A2) | 10 |
| | **P3** Os quatro estados em toda tela que busca dados | 8 |
| | **P4** Cache mostrado sem internet, com a hora | 6 |
| | **P5** Recurso nativo servindo à pergunta | 8 |
| | **P6** Favoritos guardados no aparelho | 4 |
| | **P7** Layout: Flexbox, tokens, 360 px sem rolagem lateral | 6 |
| Documento | **D1** Pergunta e situações de uso | 4 |
| | **D2** Mapa de telas | 4 |
| | **D3** A API: endereços, exemplo, conversão e limites | 7 |
| | **D4** Testes de falha com prints | 5 |
| | **D5** Decisões e descartado | 3 |
| | **D6** Organização da equipe, identificação e uso de IA | 3 |
| | **D7** Padrão Fatec: capa, sumário, tópicos, referências | 4 |
| Apresentação | **A1** App ao vivo, incluindo o modo avião | 8 |
| | **A2** Cada um explica o próprio código | 12 |
| | **Total** | **100** |

Cada critério é pontuado em quatro faixas: excelente (100%), bom (75%),
suficiente (50%) e insuficiente (25% ou zero, se não existir).

## 7. Penalidades

- Não roda com `npm install` e `npm run dev` numa pasta limpa: o app é avaliado
  pela leitura do código, valendo no máximo metade em P1 a P7.
- `fetch` fora de `api.js`: P2 pela metade.
- `display: grid` ou framework de CSS: P7 zerado.
- Chave de API no código: P2 zerado.
- Etapa sem entrega na data: o que não estava no repositório no dia não conta
  para aquela etapa.
- Documento recriado ou copiado (sem histórico): o fator de participação de
  todos é calculado sem a fonte Docs.
- Código idêntico ao de outro grupo: a parte copiada vale zero para os dois
  grupos, até a conversa com o professor.

## 8. Antes de entregar

- [ ] Todo integrante está na tabela de identificação e escreveu na própria conta.
- [ ] Clonamos numa pasta limpa, rodamos `npm install` e `npm run dev`, e o app abriu.
- [ ] Procuramos `fetch` no projeto e ele só aparece em `api.js`.
- [ ] Ligamos o modo avião e o app mostrou o aviso e os dados guardados.
- [ ] Demos F5 no detalhe e numa rota que não existe.
- [ ] Negamos a permissão do recurso nativo e o app continuou funcionando.
- [ ] Testamos a 360 px, sem rolagem lateral.
- [ ] A seção "Uso de IA" está preenchida.
- [ ] Cada integrante sabe explicar a própria parte sem ler.

---

## Decisões do grupo (não fazem parte do PDF)

| Data | Decisão | Motivo |
|---|---|---|
| 22/11 | Dupla: Danilo de Souza Martins e Gastão Victor dos Santos Gonçalves | formação do grupo |
| 22/11 | Kanban no Linear (time POK, projeto "Pokédex de Estudo — Prova final") | instrução do projeto |
| 22/11 | Recurso nativo: **Capacitor Preferences guardando os favoritos** | conta para P5 e P6 ao mesmo tempo |
| 23/11 | Gerar o APK fica **fora do escopo**; o app roda no emulador Android | prazo |
| 23/11 | Apresentação em **26/11** (o professor liberou antecipar de 03/12) | prazo |
| 23/11 | E1 em 23/11, E2 em 25/11, E3 em 26/11 | datas internas, o PDF não traz |
