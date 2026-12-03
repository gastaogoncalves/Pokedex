export const TIPOS = [
  { id: 'normal', nome: 'Normal' },
  { id: 'fire', nome: 'Fogo' },
  { id: 'water', nome: 'Água' },
  { id: 'electric', nome: 'Elétrico' },
  { id: 'grass', nome: 'Planta' },
  { id: 'ice', nome: 'Gelo' },
  { id: 'fighting', nome: 'Lutador' },
  { id: 'poison', nome: 'Venenoso' },
  { id: 'ground', nome: 'Terrestre' },
  { id: 'flying', nome: 'Voador' },
  { id: 'psychic', nome: 'Psíquico' },
  { id: 'bug', nome: 'Inseto' },
  { id: 'rock', nome: 'Pedra' },
  { id: 'ghost', nome: 'Fantasma' },
  { id: 'dragon', nome: 'Dragão' },
  { id: 'dark', nome: 'Sombrio' },
  { id: 'steel', nome: 'Aço' },
  { id: 'fairy', nome: 'Fada' },
];

export function tipoPorId(id) {
  return TIPOS.find((tipo) => tipo.id === id) ?? { id, nome: id };
}

// As respostas da API trazem o tipo como { chave }; a lista local usa { id }.
export function idDoTipo(tipo) {
  return tipo.id ?? tipo.chave;
}

export function iconeDoTipo(id) {
  return `${import.meta.env.BASE_URL}tipos/${id}.png`;
}
