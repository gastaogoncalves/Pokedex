import { ArrowLeft } from 'lucide';
import './resultados.css';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';
import { cartaoPokemon, iconeTipo } from '../../componentes/cartao-pokemon.js';
import { mostrarCarregando, mostrarFalha, mostrarVazio, avisoCache } from '../../componentes/estados.js';
import { buscarQuemVenceTipo, buscarQuemVencePokemon } from '../../servicos/api.js';
import { formatarNumero } from '../../util/formatar.js';
import { arteTipo } from '../../componentes/arte-tipo.js';
import { iconeDoTipo, idDoTipo } from '../../servicos/tipos.js';

const POR_PAGINA = 20;

const ORDENACOES = {
  vantagem: { rotulo: 'Maior vantagem', comparar: (a, b) => b.melhor - a.melhor || b.vantagens.length - a.vantagens.length || a.id - b.id },
  numero: { rotulo: 'Número', comparar: (a, b) => a.id - b.id },
  nome: { rotulo: 'Nome (A a Z)', comparar: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR') },
};

function comId(tipo) {
  return { ...tipo, id: idDoTipo(tipo) };
}

// Passa a resposta da busca para o formato que a tela desenha: fraquezas com id e cada pokémon com a vantagem dele.
export function prepararResultado(resposta, ehPokemon) {
  const { adversario, vantagens, pokemons } = resposta.dados;
  const alvo = ehPokemon ? { pokemon: { ...adversario, tipos: adversario.tipos.map(comId) } } : { tipo: comId(adversario) };
  return {
    ...resposta,
    dados: {
      alvo,
      fraquezas: vantagens.map(comId),
      pokemons: pokemons.map((p) => ({ ...p, vantagens: [{ ...comId(p.tipoForte), multiplicador: p.multiplicador }], melhor: p.multiplicador })),
    },
  };
}

function linkInicio() {
  return criar('a', { classe: 'botao botao--secundario', href: '#/', texto: 'Escolher outro adversário' });
}

function cabecalhoPokemon(pokemon, fraquezas, rotulo) {
  return criar('div', { classe: `adversario heroi--${pokemon.tipos[0].id}` }, [
    arteTipo(pokemon.tipos[0].id, 'adversario__arte'),
    criar('div', { classe: 'adversario__info' }, [
      criar('span', { classe: 'adversario__rotulo', texto: rotulo }),
      criar('h1', { classe: 'adversario__nome', texto: pokemon.nome }),
      criar('span', { classe: 'adversario__numero', texto: formatarNumero(pokemon.id) }),
      criar('div', { classe: 'adversario__tipos' }, pokemon.tipos.map((t) => iconeTipo(t))),
    ]),
    criar('img', { classe: 'adversario__imagem pixel', src: pokemon.miniatura, alt: pokemon.nome }),
    criar('div', { classe: 'adversario__fraquezas' }, [
      criar('span', { classe: 'adversario__rotulo', texto: 'Fraco contra' }),
      criar('div', { classe: 'tipos' }, fraquezas.map((f) => iconeTipo(f, `×${f.multiplicador}`))),
    ]),
  ]);
}

function cabecalhoTipo(tipo) {
  return criar('div', { classe: 'resultados__cabecalho' }, [
    criar('h1', { classe: 'tela__titulo' }, ['Quem vence ', iconeTipo(tipo), tipo.nome]),
    criar('p', {
      classe: 'tela__subtitulo',
      texto: `Pokémons dos tipos que causam dano dobrado contra ${tipo.nome}.`,
    }),
  ]);
}

export function montarResultado(alvo, { dados, doCache, atualizadoEm }, { rotulo = 'Adversário' } = {}) {
  const { alvo: adversario, fraquezas, pokemons } = dados;
  const estado = { filtro: 'todos', ordem: 'vantagem', visiveis: POR_PAGINA };
  const cabecalho = adversario.pokemon ? cabecalhoPokemon(adversario.pokemon, fraquezas, rotulo) : cabecalhoTipo(adversario.tipo);

  if (pokemons.length === 0) {
    const vazio = criar('div');
    mostrarVazio(vazio, 'Nenhum pokémon encontrado', 'Nenhum tipo causa dano dobrado contra esse adversário.', linkInicio());
    alvo.replaceChildren(doCache ? avisoCache(atualizadoEm) : '', cabecalho, vazio);
    return;
  }

  const filtros = criar('div', { classe: 'tipos', role: 'group', 'aria-label': 'Filtrar por tipo com vantagem' });
  const seletor = criar(
    'select',
    { id: 'ordem', classe: 'resultados__ordem' },
    Object.entries(ORDENACOES).map(([valor, { rotulo }]) => criar('option', { value: valor, texto: rotulo })),
  );
  const contagem = criar('p', { classe: 'resultados__contagem', 'aria-live': 'polite' });
  const lista = criar('ul', { classe: 'grade-pokemon' });
  const mais = criar('button', { classe: 'botao botao--secundario', type: 'button', texto: 'Mostrar mais' });

  function desenhar() {
    const filtrados = pokemons
      .filter((p) => estado.filtro === 'todos' || p.vantagens.some((v) => v.id === estado.filtro))
      .sort(ORDENACOES[estado.ordem].comparar);

    contagem.textContent = `${filtrados.length} ${filtrados.length === 1 ? 'pokémon vence' : 'pokémons vencem'}`;
    lista.replaceChildren(...filtrados.slice(0, estado.visiveis).map(cartaoPokemon));
    mais.hidden = filtrados.length <= estado.visiveis;

    for (const botao of filtros.children) {
      botao.setAttribute('aria-pressed', String(botao.dataset.filtro === estado.filtro));
    }
  }

  filtros.append(
    ...[{ id: 'todos', nome: 'Todos' }, ...fraquezas].map((opcao) =>
      criar(
        'button',
        {
          type: 'button',
          classe: opcao.id === 'todos' ? 'filtro filtro--todos' : 'filtro filtro--icone',
          'data-filtro': opcao.id,
          'aria-label': opcao.id === 'todos' ? undefined : `Só ${opcao.nome}`,
          title: opcao.id === 'todos' ? undefined : opcao.nome,
          aoClick: () => {
            estado.filtro = opcao.id;
            estado.visiveis = POR_PAGINA;
            desenhar();
          },
        },
        opcao.id === 'todos' ? 'Todos' : [criar('img', { classe: 'filtro__icone', src: iconeDoTipo(opcao.id), alt: '' })],
      ),
    ),
  );
  seletor.addEventListener('change', () => {
    estado.ordem = seletor.value;
    desenhar();
  });
  mais.addEventListener('click', () => {
    estado.visiveis += POR_PAGINA;
    desenhar();
  });

  alvo.replaceChildren(
    doCache ? avisoCache(atualizadoEm) : '',
    cabecalho,
    criar('div', { classe: 'resultados__controles' }, [
      filtros,
      criar('div', { classe: 'resultados__barra' }, [
        contagem,
        criar('label', { classe: 'resultados__rotulo', for: 'ordem' }, ['Ordenar por', seletor]),
      ]),
    ]),
    lista,
    mais,
  );
  desenhar();
}

export function telaResultados(tela, { tipo, id }) {
  const voltar = criar('a', { classe: 'voltar', href: '#/' }, [icone(ArrowLeft), 'Nova busca']);
  const corpo = criar('div', { classe: 'resultados' });
  tela.append(voltar, corpo);

  async function carregar() {
    mostrarCarregando(corpo, id ? 'Analisando o adversário...' : 'Buscando pokémons com vantagem...');
    try {
      const resposta = await (id ? buscarQuemVencePokemon(id) : buscarQuemVenceTipo(tipo));
      montarResultado(corpo, prepararResultado(resposta, Boolean(id)));
    } catch (erro) {
      if (erro.tipo === 'nao-encontrado') {
        const texto = id ? `Não existe pokémon "${id}".` : `"${tipo}" não é um tipo de pokémon.`;
        mostrarVazio(corpo, id ? 'Pokémon não encontrado' : 'Tipo não encontrado', texto, linkInicio());
      } else {
        mostrarFalha(corpo, erro, carregar);
      }
    }
  }

  carregar();
}
