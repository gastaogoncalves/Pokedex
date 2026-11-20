export function telaDetalhe(tela, { id }) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = `Pokémon #${id}`;
  tela.append(titulo);
}
