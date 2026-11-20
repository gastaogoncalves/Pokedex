export function telaInicio(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Qual pokémon vence esse tipo?';
  tela.append(titulo);
}
