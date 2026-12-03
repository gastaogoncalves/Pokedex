import { criar } from './elemento.js';

const ARQUIVO = `${import.meta.env.BASE_URL}mapas/kanto.png`;

export function mapaKanto() {
  const imagem = criar('img', { classe: 'mapa', src: ARQUIVO, alt: 'Mapa da região de Kanto', loading: 'lazy' });
  imagem.addEventListener('error', () => imagem.remove());
  return imagem;
}
