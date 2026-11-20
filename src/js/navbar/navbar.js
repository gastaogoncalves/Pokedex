import { rotas } from '../rotas/rotas.js';
import { criar } from '../componentes/elemento.js';
import { icone } from '../componentes/icone.js';
import { pokebola } from '../componentes/arte-tipo.js';
import { girarPokebola } from '../efeitos/giro-pokebola.js';

function link(rota) {
  const classe = rota.destaque ? 'menu__link menu__link--destaque' : 'menu__link';
  const desenho = rota.destaque
    ? criar('span', { classe: 'menu__bola' }, [pokebola()])
    : icone(rota.icone);
  const aoClicar = rota.destaque
    ? (evento) => {
        evento.preventDefault();
        girarPokebola(`#${rota.caminho}`);
      }
    : undefined;
  return criar('a', { classe, href: `#${rota.caminho}`, 'data-caminho': rota.caminho, aoClick: aoClicar }, [
    desenho,
    criar('span', { classe: 'menu__texto', texto: rota.titulo }),
  ]);
}

export function montarMenu(nav) {
  const itens = rotas.filter((rota) => rota.menu).sort((a, b) => a.menu - b.menu);
  nav.replaceChildren(...itens.map(link));
}

export function marcarAtivo(nav, caminhoAtual) {
  for (const item of nav.querySelectorAll('.menu__link')) {
    if (item.dataset.caminho === caminhoAtual) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
}
