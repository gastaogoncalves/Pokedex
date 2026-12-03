import { Preferences } from '@capacitor/preferences';

const CHAVE = 'favoritos';

// Guarda só o que a lista precisa mostrar, não o pokémon inteiro.
function resumir(pokemon) {
  return {
    id: pokemon.id,
    nome: pokemon.nome,
    miniatura: pokemon.miniatura,
    tipos: pokemon.tipos,
  };
}

async function salvar(lista) {
  await Preferences.set({ key: CHAVE, value: JSON.stringify(lista) });
}

// Lista vazia em vez de erro: JSON quebrado ou falha do plugin não derrubam o app.
export async function listarFavoritos() {
  try {
    const { value } = await Preferences.get({ key: CHAVE });
    if (!value) return [];
    const lista = JSON.parse(value);
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    console.error('Não foi possível ler os favoritos', erro);
    return [];
  }
}

export async function ehFavorito(id) {
  const lista = await listarFavoritos();
  return lista.some((item) => item.id === id);
}

export async function adicionarFavorito(pokemon) {
  const lista = await listarFavoritos();
  if (lista.some((item) => item.id === pokemon.id)) return;
  // O mais recente fica no começo da lista.
  await salvar([resumir(pokemon), ...lista]);
}

export async function removerFavorito(id) {
  const lista = await listarFavoritos();
  await salvar(lista.filter((item) => item.id !== id));
}

// Devolve o novo estado: true se virou favorito, false se saiu.
export async function alternarFavorito(pokemon) {
  if (await ehFavorito(pokemon.id)) {
    await removerFavorito(pokemon.id);
    return false;
  }
  await adicionarFavorito(pokemon);
  return true;
}
