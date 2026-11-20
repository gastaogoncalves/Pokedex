export function telaTime(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Meu time';
  tela.append(titulo);
}
