import { guardar, ler } from './cache.js';
import { formatarHora, formatarNome } from '../util/formatar.js';
import { TIPOS, tipoPorId } from './tipos.js';

const BASE = 'https://pokeapi.co/api/v2';
const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
const TEMPO_LIMITE_MS = 10000;
// Acima deste id a PokéAPI lista formas alternativas (megas, regionais), que repetiriam pokémons na lista.
const ULTIMO_ID_BASE = 1025;

const NOMES_STAT = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Ataque Esp.',
  'special-defense': 'Defesa Esp.',
  speed: 'Velocidade',
};

export class ErroApi extends Error {
  constructor(tipo, mensagem) {
    super(mensagem);
    this.tipo = tipo;
  }
}

async function buscarJson(caminho) {
  let resposta;
  try {
    // Sem o no-store o navegador reaproveita o cache HTTP da PokéAPI (24h) e o modo offline nunca chega ao cache do app.
    resposta = await fetch(`${BASE}${caminho}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
  } catch (erro) {
    if (!navigator.onLine) throw new ErroApi('sem-internet', 'Você está sem internet.');
    if (erro.name === 'TimeoutError') throw new ErroApi('erro', 'A PokéAPI demorou demais para responder.');
    throw new ErroApi('erro', 'Não foi possível falar com a PokéAPI.');
  }
  if (resposta.status === 404) throw new ErroApi('nao-encontrado', 'Nada encontrado com esse nome.');
  if (!resposta.ok) throw new ErroApi('erro', `A PokéAPI respondeu com erro ${resposta.status}.`);
  return resposta.json();
}

async function comCache(chave, buscar) {
  try {
    const dados = await buscar();
    const registro = guardar(chave, dados);
    return { dados, doCache: false, atualizadoEm: registro.atualizadoEm };
  } catch (erro) {
    const salvo = erro.tipo === 'nao-encontrado' ? null : ler(chave);
    if (salvo) return { dados: salvo.dados, doCache: true, atualizadoEm: salvo.atualizadoEm };
    throw erro instanceof ErroApi ? erro : new ErroApi('erro', 'A resposta da PokéAPI veio num formato inesperado.');
  }
}

// Para buscas que juntam várias respostas: se uma parte veio do cache, o aviso aparece,
// e a hora é a da parte mais antiga, para o aviso não mentir sobre a idade dos dados.
function juntar(respostas, dados) {
  return {
    dados,
    doCache: respostas.some((r) => r.doCache),
    atualizadoEm: Math.min(...respostas.map((r) => r.atualizadoEm)),
  };
}

// Texto do aviso de cache, igual em todas as telas: "dados de 14h32".
export function textoDoCache(atualizadoEm) {
  return `dados de ${formatarHora(atualizadoEm)}`;
}

function idDaUrl(url) {
  return Number(url.split('/').filter(Boolean).pop());
}

export function miniatura(id) {
  return `${SPRITES}/${id}.png`;
}

export function tipoDoApp(chave) {
  return { chave, nome: tipoPorId(chave).nome };
}

// A PokéAPI usa { name, url } tanto na lista geral quanto na lista de pokémons de um tipo.
function converterItens(itens) {
  return itens
    .map((item) => ({ id: idDaUrl(item.url), nome: formatarNome(item.name), chave: item.name }))
    .filter((p) => p.id <= ULTIMO_ID_BASE)
    .map((p) => ({ ...p, miniatura: miniatura(p.id) }));
}

export function converterLista(json) {
  return converterItens(json.results);
}

export function converterTipo(json) {
  const chaves = (tipos) => tipos.map((t) => t.name);
  const relacoes = json.damage_relations;
  return {
    ...tipoDoApp(json.name),
    recebeDobro: chaves(relacoes.double_damage_from),
    recebeMetade: chaves(relacoes.half_damage_from),
    recebeNada: chaves(relacoes.no_damage_from),
    pokemons: converterItens(json.pokemon.map((p) => p.pokemon)),
  };
}

// A PokéAPI manda altura em decímetros e peso em hectogramas.
export function converterPokemon(json) {
  return {
    id: json.id,
    nome: formatarNome(json.name),
    chave: json.name,
    miniatura: miniatura(json.id),
    imagem: json.sprites?.other?.['official-artwork']?.front_default ?? miniatura(json.id),
    tipos: [...json.types].sort((a, b) => a.slot - b.slot).map((t) => tipoDoApp(t.type.name)),
    alturaM: json.height / 10,
    pesoKg: json.weight / 10,
    stats: json.stats.map((s) => ({
      chave: s.stat.name,
      nome: NOMES_STAT[s.stat.name] ?? formatarNome(s.stat.name),
      valor: s.base_stat,
    })),
  };
}

export function buscarListaPokemon() {
  return comCache('lista-pokemon', async () => converterLista(await buscarJson(`/pokemon?limit=${ULTIMO_ID_BASE}`)));
}

export function buscarPokemon(id) {
  return comCache(`pokemon:${id}`, async () => {
    try {
      return converterPokemon(await buscarJson(`/pokemon/${id}`));
    } catch (erro) {
      if (erro.tipo === 'nao-encontrado') throw new ErroApi('nao-encontrado', 'Nenhum pokémon com esse número.');
      throw erro;
    }
  });
}

export function buscarTipo(chave) {
  return comCache(`tipo:${chave}`, async () => {
    try {
      return converterTipo(await buscarJson(`/type/${chave}`));
    } catch (erro) {
      if (erro.tipo === 'nao-encontrado') throw new ErroApi('nao-encontrado', 'Esse tipo não existe.');
      throw erro;
    }
  });
}

// Recebe os `dados` de buscarTipo de cada tipo do adversário. Um tipo atacante que
// acerta os dois tipos em dobro vale 4×; se um deles é imune, a vantagem some (0×).
export function calcularVantagens(tiposDoAdversario) {
  return TIPOS.map((atacante) => {
    let multiplicador = 1;
    for (const defensor of tiposDoAdversario) {
      if (defensor.recebeDobro.includes(atacante.id)) multiplicador *= 2;
      if (defensor.recebeMetade.includes(atacante.id)) multiplicador *= 0.5;
      if (defensor.recebeNada.includes(atacante.id)) multiplicador *= 0;
    }
    return { chave: atacante.id, nome: atacante.nome, multiplicador };
  })
    .filter((v) => v.multiplicador >= 2)
    .sort((a, b) => b.multiplicador - a.multiplicador || a.nome.localeCompare(b.nome, 'pt-BR'));
}

export async function buscarVantagens(id) {
  const pokemon = await buscarPokemon(id);
  const tipos = await Promise.all(pokemon.dados.tipos.map((t) => buscarTipo(t.chave)));
  const vantagens = calcularVantagens(tipos.map((t) => t.dados));
  return juntar([pokemon, ...tipos], { adversario: pokemon.dados, vantagens });
}

export async function buscarVantagensDoTipo(chave) {
  const tipo = await buscarTipo(chave);
  const adversario = { chave: tipo.dados.chave, nome: tipo.dados.nome };
  return juntar([tipo], { adversario, vantagens: calcularVantagens([tipo.dados]) });
}

export async function buscarPokemonsDoTipo(chave) {
  const tipo = await buscarTipo(chave);
  return { ...tipo, dados: tipo.dados.pokemons };
}

// "Quem vence esse tipo?": os pokémons dos tipos fortes contra ele. Um pokémon com
// dois tipos fortes aparece uma vez só, pelo maior multiplicador.
export async function buscarQuemVenceTipo(chave) {
  const resposta = await buscarVantagensDoTipo(chave);
  const { vantagens } = resposta.dados;
  const fortes = await Promise.all(vantagens.map((v) => buscarTipo(v.chave)));

  const porId = new Map();
  fortes.forEach((forte, i) => {
    const { multiplicador } = vantagens[i];
    const tipoForte = { chave: vantagens[i].chave, nome: vantagens[i].nome };
    for (const pokemon of forte.dados.pokemons) {
      const atual = porId.get(pokemon.id);
      if (!atual || multiplicador > atual.multiplicador) porId.set(pokemon.id, { ...pokemon, tipoForte, multiplicador });
    }
  });
  const pokemons = [...porId.values()].sort((a, b) => b.multiplicador - a.multiplicador || a.id - b.id);

  return juntar([resposta, ...fortes], { ...resposta.dados, pokemons });
}
