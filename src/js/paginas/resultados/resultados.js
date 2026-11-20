export function telaResultados(tela, { tipo, id }) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = id ? 'Batalha' : 'Resultados';
  const subtitulo = document.createElement('p');
  subtitulo.className = 'tela__subtitulo';
  subtitulo.textContent = id ? `Adversário #${id}` : `Tipo: ${tipo}`;
  tela.append(titulo, subtitulo);
}
