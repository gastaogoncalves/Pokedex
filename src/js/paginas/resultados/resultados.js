export function telaResultados(tela, { tipo }) {
  const titulo = document.createElement('h1');
  titulo.className = 'tela__titulo';
  titulo.textContent = 'Resultados';
  const subtitulo = document.createElement('p');
  subtitulo.className = 'tela__subtitulo';
  subtitulo.textContent = `Tipo: ${tipo}`;
  tela.append(titulo, subtitulo);
}
