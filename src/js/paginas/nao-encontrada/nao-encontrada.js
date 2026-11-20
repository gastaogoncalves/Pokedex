export function telaNaoEncontrada(tela) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Página não encontrada';

  const voltar = document.createElement('a');
  voltar.className = 'botao';
  voltar.href = '#/';
  voltar.textContent = 'Voltar ao início';

  tela.append(titulo, voltar);
}
