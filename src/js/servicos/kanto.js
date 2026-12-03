const LUGARES = [
  { id: 'indigo', nome: 'Planalto Indigo' },
  { id: 'victory-road', nome: 'Victory Road' },
  { id: 'pewter', nome: 'Pewter' },
  { id: 'floresta-viridian', nome: 'Floresta de Viridian' },
  { id: 'viridian', nome: 'Viridian' },
  { id: 'pallet', nome: 'Pallet' },
  { id: 'cinnabar', nome: 'Cinnabar' },
  { id: 'mt-moon', nome: 'Mt. Moon' },
  { id: 'caverna-cerulean', nome: 'Caverna de Cerulean' },
  { id: 'cerulean', nome: 'Cerulean' },
  { id: 'celadon', nome: 'Celadon' },
  { id: 'saffron', nome: 'Saffron' },
  { id: 'lavender', nome: 'Lavender' },
  { id: 'rock-tunnel', nome: 'Rock Tunnel' },
  { id: 'usina', nome: 'Usina' },
  { id: 'vermilion', nome: 'Vermilion' },
  { id: 'diglett', nome: 'Caverna Diglett' },
  { id: 'safari', nome: 'Zona Safari' },
  { id: 'fuchsia', nome: 'Fuchsia' },
  { id: 'seafoam', nome: 'Ilhas Seafoam' },
];

const PALAVRAS = [
  ['viridian-forest', 'floresta-viridian'],
  ['viridian', 'viridian'],
  ['pallet', 'pallet'],
  ['pewter', 'pewter'],
  ['cerulean-cave', 'caverna-cerulean'],
  ['cerulean', 'cerulean'],
  ['ss-anne', 'vermilion'],
  ['vermilion', 'vermilion'],
  ['pokemon-tower', 'lavender'],
  ['lavender', 'lavender'],
  ['celadon', 'celadon'],
  ['saffron', 'saffron'],
  ['safari-zone', 'safari'],
  ['fuchsia', 'fuchsia'],
  ['pokemon-mansion', 'cinnabar'],
  ['cinnabar', 'cinnabar'],
  ['mt-moon', 'mt-moon'],
  ['rock-tunnel', 'rock-tunnel'],
  ['power-plant', 'usina'],
  ['seafoam', 'seafoam'],
  ['victory-road', 'victory-road'],
  ['digletts-cave', 'diglett'],
  ['indigo', 'indigo'],
];

export function lugarPorId(id) {
  return LUGARES.find((lugar) => lugar.id === id);
}

export function localizarArea(area) {
  const rota = area.match(/^kanto-(?:sea-)?route-(\d+)/);
  if (rota && !area.includes('pokemon-center')) return { rota: Number(rota[1]) };
  const encontrado = PALAVRAS.find(([palavra]) => area.includes(palavra));
  return encontrado ? { lugar: encontrado[1] } : null;
}
