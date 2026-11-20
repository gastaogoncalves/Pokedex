export function telaSobre(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Sobre';
  tela.append(titulo);
}
