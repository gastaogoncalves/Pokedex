import { ArrowLeft, Heart, Swords, MapPinOff, Ruler, Weight } from 'lucide';
import './detalhe.css';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';
import { mostrarCarregando, mostrarFalha, mostrarVazio, avisoCache } from '../../componentes/estados.js';
import { mapaKanto } from '../../componentes/mapa-kanto.js';
import { arteTipo } from '../../componentes/arte-tipo.js';
import { iconeTipo } from '../../componentes/cartao-pokemon.js';
import { buscarPokemon, buscarOndeVive } from '../../servicos/api.js';
import { ehFavorito, alternarFavorito } from '../../servicos/favoritos.js';
import { iniciarBatalha } from '../../efeitos/transicao.js';
import { formatarNumero } from '../../util/formatar.js';
import { idDoTipo } from '../../servicos/tipos.js';

const ATRIBUTO_MAXIMO = 255;
const ATRIBUTO_BOM = 60;
function botaoFavorito(pokemon, salvo) {
  const botao = criar('button', { classe: 'heroi__botao favoritar', type: 'button' });

  function atualizar(estaSalvo) {
    botao.setAttribute('aria-pressed', String(estaSalvo));
    botao.setAttribute('aria-label', estaSalvo ? 'Remover dos favoritos' : 'Salvar nos favoritos');
    botao.replaceChildren(icone(Heart));
  }

  botao.addEventListener('click', async () => {
    botao.disabled = true;
    try {
      atualizar(await alternarFavorito(pokemon));
    } finally {
      botao.disabled = false;
    }
  });

  atualizar(salvo);
  return botao;
}

function caixa(desenho, rotulo, valor) {
  return criar('div', { classe: 'caixa' }, [
    criar('dt', { classe: 'caixa__rotulo' }, [icone(desenho), rotulo]),
    criar('dd', { classe: 'caixa__valor', texto: valor }),
  ]);
}

function barraAtributo({ nome, valor }) {
  const preenchido = criar('span', {
    classe: `atributo__preenchido ${valor >= ATRIBUTO_BOM ? 'atributo__preenchido--alto' : 'atributo__preenchido--baixo'}`,
  });
  preenchido.style.width = `${Math.min(100, (valor / ATRIBUTO_MAXIMO) * 100)}%`;
  return criar('li', { classe: 'atributo' }, [
    criar('span', { classe: 'atributo__nome', texto: nome }),
    criar('span', { classe: 'atributo__valor', texto: String(valor) }),
    criar('span', { classe: 'atributo__trilho', 'aria-hidden': 'true' }, [preenchido]),
  ]);
}

function painelSobre(pokemon) {
  const numero = (valor) => valor.toLocaleString('pt-BR');
  return criar('dl', { classe: 'caixas' }, [
    caixa(Weight, 'Peso', `${numero(pokemon.pesoKg)} kg`),
    caixa(Ruler, 'Altura', `${numero(pokemon.alturaM)} m`),
  ]);
}

function painelAtributos(pokemon) {
  const total = pokemon.stats.reduce((soma, a) => soma + a.valor, 0);
  return criar('div', { classe: 'painel__bloco' }, [
    criar('ul', { classe: 'atributos' }, pokemon.stats.map(barraAtributo)),
    criar('p', { classe: 'atributos__total' }, ['Total ', criar('strong', { texto: String(total) })]),
  ]);
}

function listaLocais(nomes) {
  return criar('ul', { classe: 'locais' }, nomes.map((nome) => criar('li', { classe: 'chip chip--local', texto: nome })));
}

function montarOndeVive(alvo, { dados, doCache, atualizadoEm }) {
  const { regiao, habitat, lendario, kanto, outrosJogos } = dados;
  const temKanto = kanto.rotas.length + kanto.lugares.length > 0;
  const resumo = [
    `Região de origem: ${regiao.nome}${regiao.geracao ? ` (${regiao.geracao}ª geração)` : ''}`,
    habitat && `Habitat: ${habitat}`,
    lendario && 'Lendário ou mítico',
  ].filter(Boolean);

  const blocos = [
    doCache ? avisoCache(atualizadoEm) : '',
    criar('ul', { classe: 'onde__resumo' }, resumo.map((texto) => criar('li', { texto }))),
    criar('h3', { classe: 'painel__titulo', texto: 'Kanto em FireRed e LeafGreen' }),
  ];

  if (temKanto) {
    blocos.push(mapaKanto(), listaLocais(kanto.nomes));
  } else {
    blocos.push(
      criar('div', { classe: 'onde__vazio' }, [
        icone(MapPinOff),
        criar('p', { texto: 'Este pokémon não aparece na natureza de Kanto nesses jogos.' }),
      ]),
    );
  }
  if (kanto.foraDoMapa.length > 0) {
    blocos.push(criar('p', { classe: 'onde__extra', texto: 'Também nas Ilhas Sevii e outros pontos:' }), listaLocais(kanto.foraDoMapa));
  }
  if (outrosJogos.length > 0) {
    blocos.push(
      criar('details', { classe: 'onde__jogos' }, [
        criar('summary', { texto: `Em outros jogos (${outrosJogos.length})` }),
        ...outrosJogos.map((g) => criar('div', { classe: 'onde__jogo' }, [criar('strong', { texto: g.jogo }), listaLocais(g.locais)])),
      ]),
    );
  }
  alvo.replaceChildren(...blocos);
}

function painelOndeVive(pokemon) {
  const painel = criar('div', { classe: 'painel__bloco' });
  let carregado = false;

  async function carregar() {
    carregado = true;
    mostrarCarregando(painel, 'Procurando onde ele vive...');
    try {
      montarOndeVive(painel, await buscarOndeVive(pokemon.id));
    } catch (erro) {
      if (erro.tipo === 'nao-encontrado') {
        mostrarVazio(painel, 'Sem dados de localização', 'A PokéAPI não tem os locais deste pokémon.');
      } else {
        mostrarFalha(painel, erro, carregar);
      }
    }
  }

  return { painel, abrir: () => carregado || carregar() };
}

function abas(definicoes) {
  const lista = criar('div', { classe: 'abas', role: 'tablist', 'aria-label': 'Informações do pokémon' });
  const paineis = [];

  definicoes.forEach((def, i) => {
    const idAba = `aba-${def.id}`;
    const idPainel = `painel-${def.id}`;
    const aba = criar('button', {
      id: idAba,
      classe: 'aba',
      type: 'button',
      role: 'tab',
      'aria-controls': idPainel,
      texto: def.titulo,
    });
    const painel = criar('div', { id: idPainel, classe: 'painel', role: 'tabpanel', 'aria-labelledby': idAba }, [def.conteudo]);
    aba.addEventListener('click', () => selecionar(i));
    aba.addEventListener('keydown', (evento) => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
      if (!passo) return;
      const proximo = (i + passo + definicoes.length) % definicoes.length;
      selecionar(proximo);
      lista.children[proximo].focus();
    });
    lista.append(aba);
    paineis.push(painel);
  });

  function selecionar(indice) {
    [...lista.children].forEach((aba, i) => {
      const ativa = i === indice;
      aba.setAttribute('aria-selected', String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      paineis[i].hidden = !ativa;
    });
    definicoes[indice].aoAbrir?.();
  }

  selecionar(0);
  return criar('div', { classe: 'abas__conjunto' }, [lista, ...paineis]);
}

function vitrine(pokemon) {
  return criar('div', { classe: 'heroi__vitrine' }, [
    criar('img', { classe: 'heroi__imagem pixel', src: pokemon.miniatura, alt: pokemon.nome }),
  ]);
}

async function montarDetalhe(alvo, { dados: pokemon, doCache, atualizadoEm }, voltarFora) {
  const salvo = await ehFavorito(pokemon.id);
  const ondeVive = painelOndeVive(pokemon);
  const tipoPrincipal = idDoTipo(pokemon.tipos[0]);
  voltarFora.remove();

  alvo.replaceChildren(
    doCache ? avisoCache(atualizadoEm) : '',
    criar('article', { classe: 'detalhe' }, [
      criar('div', { classe: `heroi heroi--${tipoPrincipal}` }, [
        arteTipo(tipoPrincipal, 'heroi__arte'),
        criar('div', { classe: 'heroi__barra' }, [
          criar('a', { classe: 'heroi__botao', href: '#/', 'aria-label': 'Voltar', aoClick: voltarNoHistorico }, [icone(ArrowLeft)]),
          botaoFavorito(pokemon, salvo),
        ]),
        criar('div', { classe: 'heroi__titulo' }, [
          criar('span', { classe: 'heroi__numero', texto: formatarNumero(pokemon.id) }),
          criar('h1', { classe: 'heroi__nome', texto: pokemon.nome }),
          criar('div', { classe: 'heroi__tipos' }, pokemon.tipos.map((t) => iconeTipo(t))),
        ]),
        vitrine(pokemon),
      ]),
      criar('div', { classe: 'detalhe__folha' }, [
        abas([
          { id: 'sobre', titulo: 'Sobre', conteudo: painelSobre(pokemon) },
          { id: 'atributos', titulo: 'Atributos', conteudo: painelAtributos(pokemon) },
          { id: 'onde', titulo: 'Onde vive', conteudo: ondeVive.painel, aoAbrir: ondeVive.abrir },
        ]),
        criar('div', { classe: 'detalhe__acoes' }, [
          criar(
            'button',
            { classe: 'botao', type: 'button', aoClick: () => iniciarBatalha(`#/enfrentar/${pokemon.id}`) },
            [icone(Swords), `Quem vence ${pokemon.nome}?`],
          ),
        ]),
      ]),
    ]),
  );
}

function voltarNoHistorico(evento) {
  if (history.length > 1) {
    evento.preventDefault();
    history.back();
  }
}

export function telaDetalhe(tela, { id }) {
  const voltar = criar('a', { classe: 'voltar', href: '#/', aoClick: voltarNoHistorico }, [icone(ArrowLeft), 'Voltar']);
  const corpo = criar('div', { classe: 'detalhe__corpo' });
  tela.append(voltar, corpo);

  const linkInicio = () => criar('a', { classe: 'botao botao--secundario', href: '#/', texto: 'Ir para o início' });

  async function carregar() {
    if (!/^\d+$/.test(id)) {
      mostrarVazio(corpo, 'Pokémon não encontrado', 'O endereço precisa ter o número do pokémon.', linkInicio());
      return;
    }
    mostrarCarregando(corpo, 'Carregando pokémon...');
    try {
      await montarDetalhe(corpo, await buscarPokemon(id), voltar);
    } catch (erro) {
      if (erro.tipo === 'nao-encontrado') {
        mostrarVazio(corpo, 'Pokémon não encontrado', `Não existe pokémon com o número ${id}.`, linkInicio());
      } else {
        mostrarFalha(corpo, erro, carregar);
      }
    }
  }

  carregar();
}
