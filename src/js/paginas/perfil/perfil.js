export function telaPerfil(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Perfil';
  tela.append(titulo);
}
