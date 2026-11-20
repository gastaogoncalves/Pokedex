export function telaFavoritos(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Favoritos';
  tela.append(titulo);
}
