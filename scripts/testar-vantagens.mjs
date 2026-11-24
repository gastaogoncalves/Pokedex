// Confere calcularVantagens com os exemplos de docs/specs/api.md, sem internet.
// Os JSONs abaixo são recortes de /type/{nome} da PokéAPI, só com os campos usados.
import { converterTipo, calcularVantagens } from '../src/js/servicos/api.js';

function tipo(name, dobro, metade = [], nada = []) {
  const lista = (nomes) => nomes.map((n) => ({ name: n }));
  return converterTipo({
    name,
    damage_relations: {
      double_damage_from: lista(dobro),
      half_damage_from: lista(metade),
      no_damage_from: lista(nada),
    },
    pokemon: [],
  });
}

const TIPOS = {
  fire: tipo('fire', ['ground', 'rock', 'water'], ['bug', 'steel', 'fire', 'grass', 'ice', 'fairy']),
  flying: tipo('flying', ['electric', 'ice', 'rock'], ['grass', 'fighting', 'bug'], ['ground']),
  water: tipo('water', ['grass', 'electric'], ['steel', 'fire', 'water', 'ice']),
  grass: tipo('grass', ['flying', 'poison', 'bug', 'fire', 'ice'], ['ground', 'water', 'grass', 'electric']),
  poison: tipo('poison', ['ground', 'psychic'], ['fighting', 'poison', 'bug', 'grass', 'fairy']),
  electric: tipo('electric', ['ground'], ['flying', 'steel', 'electric']),
};

const casos = [
  { adversario: 'Charizard', tipos: ['fire', 'flying'], esperado: 'Pedra 4×, Água 2×, Elétrico 2×' },
  { adversario: 'Gyarados', tipos: ['water', 'flying'], esperado: 'Elétrico 4×, Pedra 2×' },
  { adversario: 'Bulbasaur', tipos: ['grass', 'poison'], esperado: 'Fogo 2×, Gelo 2×, Psíquico 2×, Voador 2×' },
  { adversario: 'Pikachu', tipos: ['electric'], esperado: 'Terrestre 2×' },
];

let falhas = 0;
for (const caso of casos) {
  const obtido = calcularVantagens(caso.tipos.map((t) => TIPOS[t]))
    .map((v) => `${v.nome} ${v.multiplicador}×`)
    .join(', ');
  const ok = obtido === caso.esperado;
  if (!ok) falhas++;
  console.log(`${ok ? '✓' : '✗'} ${caso.adversario} (${caso.tipos.join('/')}): ${obtido}`);
  if (!ok) console.log(`    esperado: ${caso.esperado}`);
}

if (falhas) {
  console.error(`\n✗ ${falhas} caso(s) com resultado diferente do esperado.`);
  process.exit(1);
}
console.log('\n✓ calcularVantagens bate com os exemplos da spec.');
