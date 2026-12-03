// Provoca cada falha da PokéAPI sem internet de verdade: troca fetch, localStorage e
// navigator.onLine por versões falsas e confere o que o api.js devolve (A3 e A4).
// Roteiro para provocar os mesmos casos no navegador: docs/specs/api.md.
const memoria = new Map();
globalThis.localStorage = {
  getItem: (chave) => (memoria.has(chave) ? memoria.get(chave) : null),
  setItem: (chave, valor) => memoria.set(chave, String(valor)),
};
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });

const { buscarPokemon, ErroApi } = await import('../src/js/servicos/api.js');

const PIKACHU = {
  id: 25,
  name: 'pikachu',
  height: 4,
  weight: 60,
  sprites: {},
  types: [{ slot: 1, type: { name: 'electric' } }],
  stats: [{ base_stat: 35, stat: { name: 'hp' } }],
};

function resposta(status, corpo) {
  return { status, ok: status >= 200 && status < 300, json: async () => corpo };
}

function simular({ fetch, online = true }) {
  globalThis.fetch = fetch;
  navigator.onLine = online;
}

const semRede = () => Promise.reject(new TypeError('Failed to fetch'));
const estourouTempo = () => Promise.reject(new DOMException('The operation timed out.', 'TimeoutError'));

async function resultado(id) {
  try {
    const r = await buscarPokemon(id);
    return { ok: true, doCache: r.doCache, nome: r.dados.nome };
  } catch (erro) {
    return { ok: false, tipo: erro instanceof ErroApi ? erro.tipo : 'fora-do-padrao' };
  }
}

let falhas = 0;
async function caso(nome, id, esperado) {
  const obtido = await resultado(id);
  const ok = Object.entries(esperado).every(([campo, valor]) => obtido[campo] === valor);
  if (!ok) falhas++;
  console.log(`${ok ? '✓' : '✗'} ${nome}: ${JSON.stringify(obtido)}`);
  if (!ok) console.log(`    esperado: ${JSON.stringify(esperado)}`);
}

// Estados "sem nada guardado": usam ids que nunca foram buscados com sucesso.
simular({ fetch: semRede, online: false });
await caso('Sem internet e sem cache', 1, { ok: false, tipo: 'sem-internet' });

simular({ fetch: estourouTempo });
await caso('Timeout e sem cache', 2, { ok: false, tipo: 'erro' });

simular({ fetch: async () => resposta(404, {}) });
await caso('404', 99999, { ok: false, tipo: 'nao-encontrado' });
console.log(`  ${memoria.has('cache:pokemon:99999') ? '✗' : '✓'} 404 não foi guardado no cache`);
if (memoria.has('cache:pokemon:99999')) falhas++;

simular({ fetch: async () => resposta(500, {}) });
await caso('Erro 500 e sem cache', 3, { ok: false, tipo: 'erro' });

simular({ fetch: async () => resposta(200, { id: 4 }) });
await caso('JSON inesperado e sem cache', 4, { ok: false, tipo: 'erro' });

// Com cache: uma busca boa primeiro, depois cada falha deve devolver o que ficou guardado.
simular({ fetch: async () => resposta(200, PIKACHU) });
await caso('Online (grava o cache)', 25, { ok: true, doCache: false, nome: 'Pikachu' });

simular({ fetch: semRede, online: false });
await caso('Sem internet e com cache', 25, { ok: true, doCache: true, nome: 'Pikachu' });

simular({ fetch: estourouTempo });
await caso('Timeout e com cache', 25, { ok: true, doCache: true, nome: 'Pikachu' });

simular({ fetch: async () => resposta(500, {}) });
await caso('Erro 500 e com cache', 25, { ok: true, doCache: true, nome: 'Pikachu' });

// Um 404 vale mais que um cache antigo: o id deixou de existir, então não se mostra o que sobrou.
memoria.set('cache:pokemon:99999', JSON.stringify({ dados: { nome: 'Antigo' }, atualizadoEm: Date.now() }));
simular({ fetch: async () => resposta(404, {}) });
await caso('404 ignora o cache antigo', 99999, { ok: false, tipo: 'nao-encontrado' });

if (falhas) {
  console.error(`\n✗ ${falhas} caso(s) com resultado diferente do esperado.`);
  process.exit(1);
}
console.log('\n✓ O api.js trata cada falha como a prova pede.');
