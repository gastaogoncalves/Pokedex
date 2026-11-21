import { Search, Swords } from 'lucide';
import './inicio.css';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';
import { TIPOS } from '../../servicos/tipos.js';
import { buscarListaPokemon } from '../../servicos/api.js';
import { iniciarBatalha } from '../../efeitos/transicao.js';
import { normalizarTexto, formatarNumero, formatarHora, formatarNome } from '../../util/formatar.js';

const ICONES_TIPOS = `${import.meta.env.BASE_URL}tipos`;

function atalhoTipo(tipo) {
  return criar(
    'a',
    {
      classe: `atalho-tipo atalho-tipo--${tipo.id}`,
      href: `#/resultados/${tipo.id}`,
      'aria-label': `${formatarNome(tipo.id)} (${tipo.nome})`,
      aoClick: (evento) => {
        evento.preventDefault();
        iniciarBatalha(`#/resultados/${tipo.id}`);
      },
    },
    [
      criar('img', { classe: 'atalho-tipo__icone', src: `${ICONES_TIPOS}/${tipo.id}.png`, alt: '' }),
      criar('span', { classe: 'atalho-tipo__nome', texto: formatarNome(tipo.id) }),
    ],
  );
}

const MAX_SUGESTOES = 6;

function encontrarTipo(texto) {
  const procurado = normalizarTexto(texto);
  return TIPOS.find((tipo) => normalizarTexto(tipo.nome) === procurado || tipo.id === procurado);
}

function filtrarPokemons(lista, texto) {
  const procurado = normalizarTexto(texto).replace(/^#/, '');
  if (!procurado) return [];
  if (/^\d+$/.test(procurado)) return lista.filter((p) => String(p.id).startsWith(String(Number(procurado))));
  const comecam = lista.filter((p) => normalizarTexto(p.nome).startsWith(procurado));
  const contem = lista.filter((p) => !comecam.includes(p) && normalizarTexto(p.nome).includes(procurado));
  return [...comecam, ...contem];
}

function sugestao(pokemon) {
  return criar('li', {}, [
    criar('button', { classe: 'sugestao', type: 'button', aoClick: () => iniciarBatalha(`#/enfrentar/${pokemon.id}`) }, [
      criar('img', { classe: 'sugestao__imagem', src: pokemon.miniatura, alt: '', loading: 'lazy' }),
      criar('span', { classe: 'sugestao__nome', texto: pokemon.nome }),
      criar('span', { classe: 'sugestao__numero', texto: formatarNumero(pokemon.id) }),
      icone(Swords),
    ]),
  ]);
}

export function telaInicio(tela) {
  let lista = null;

  const campo = criar('input', {
    id: 'campo-busca',
    classe: 'busca__campo',
    type: 'search',
    placeholder: 'Nome ou número do pokémon',
    autocomplete: 'off',
    'aria-describedby': 'busca-ajuda',
    'aria-controls': 'sugestoes',
  });
  const mensagem = criar('p', { classe: 'busca__mensagem', role: 'alert' });
  const situacaoLista = criar('p', { id: 'busca-ajuda', classe: 'busca__ajuda' });
  const sugestoes = criar('ul', { id: 'sugestoes', classe: 'sugestoes', 'aria-label': 'Pokémons encontrados' });

  function atualizarSugestoes() {
    mensagem.textContent = '';
    if (!lista) return;
    const encontrados = filtrarPokemons(lista, campo.value).slice(0, MAX_SUGESTOES);
    sugestoes.replaceChildren(...encontrados.map(sugestao));
    if (campo.value.trim() && encontrados.length === 0 && !encontrarTipo(campo.value)) {
      situacaoLista.textContent = 'Nenhum pokémon com esse nome.';
    } else {
      situacaoLista.textContent = 'Toque no pokémon que você vai enfrentar.';
    }
  }

  async function carregarLista() {
    situacaoLista.replaceChildren('Carregando a lista de pokémons...');
    try {
      const { dados, doCache, atualizadoEm } = await buscarListaPokemon();
      lista = dados;
      situacaoLista.textContent = doCache
        ? `Sem conexão. Usando a lista guardada às ${formatarHora(atualizadoEm)}.`
        : 'Toque no pokémon que você vai enfrentar.';
      atualizarSugestoes();
    } catch (erro) {
      const texto = erro.tipo === 'sem-internet' ? 'Sem internet para carregar os pokémons.' : erro.message;
      situacaoLista.replaceChildren(
        texto,
        ' ',
        criar('button', { classe: 'busca__tentar', type: 'button', texto: 'Tentar de novo', aoClick: carregarLista }),
      );
    }
  }

  campo.addEventListener('input', atualizarSugestoes);

  const formulario = criar(
    'form',
    {
      classe: 'busca',
      role: 'search',
      aoSubmit: (evento) => {
        evento.preventDefault();
        const texto = campo.value.trim();
        if (!texto) {
          mensagem.textContent = 'Digite o nome ou o número de um pokémon.';
          campo.focus();
          return;
        }
        const tipo = encontrarTipo(texto);
        if (tipo) {
          iniciarBatalha(`#/resultados/${tipo.id}`);
          return;
        }
        const [primeiro] = lista ? filtrarPokemons(lista, texto) : [];
        if (primeiro) {
          iniciarBatalha(`#/enfrentar/${primeiro.id}`);
        } else if (!lista && /^#?\d+$/.test(texto)) {
          iniciarBatalha(`#/enfrentar/${Number(texto.replace('#', ''))}`);
        } else if (!lista) {
          mensagem.textContent = 'A lista de pokémons ainda não carregou. Use o número do pokémon ou tente de novo.';
        } else {
          mensagem.textContent = 'Não achei esse pokémon. Confira o nome ou use o número.';
          campo.focus();
        }
      },
    },
    [
      criar('label', { classe: 'busca__rotulo', for: 'campo-busca', texto: 'Quem você vai enfrentar?' }),
      criar('div', { classe: 'busca__linha' }, [
        campo,
        criar('button', { classe: 'botao', type: 'submit', 'aria-label': 'Buscar' }, [icone(Search)]),
      ]),
      mensagem,
      situacaoLista,
      sugestoes,
    ],
  );

  tela.append(
    criar('div', { classe: 'inicio__cabecalho' }, [
      criar('h1', { classe: 'inicio__titulo', texto: 'Pokédex' }),
      criar('p', { classe: 'inicio__pergunta', texto: 'Qual pokémon vence esse tipo?' }),
      criar('p', {
        classe: 'tela__subtitulo',
        texto: 'Escolha o adversário e veja quem causa mais dano contra ele.',
      }),
    ]),
    formulario,
    criar('div', { classe: 'inicio__atalhos' }, [
      criar('h2', { classe: 'inicio__subtitulo', texto: 'Ou escolha só o tipo' }),
      criar('div', { classe: 'atalhos-tipos' }, TIPOS.map(atalhoTipo)),
    ]),
  );

  carregarLista();
}
