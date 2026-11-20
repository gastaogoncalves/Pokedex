import { createElement } from 'lucide';
import { rotas } from '../rotas/rotas.js';

function icone(desenho) {
  const svg = createElement(desenho);
  svg.setAttribute('class', 'icone');
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}

export function montarMenu(nav) {
  const links = rotas
    .filter((rota) => rota.noMenu)
    .map((rota) => {
      const link = document.createElement('a');
      link.className = 'menu__link';
      link.href = `#${rota.caminho}`;
      link.dataset.caminho = rota.caminho;
      link.append(icone(rota.icone), rota.titulo);
      return link;
    });
  nav.replaceChildren(...links);
}

export function marcarAtivo(nav, caminhoAtual) {
  for (const link of nav.querySelectorAll('.menu__link')) {
    if (link.dataset.caminho === caminhoAtual) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
