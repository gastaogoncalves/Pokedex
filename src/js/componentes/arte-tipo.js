import { DESENHOS } from './desenhos-tipos.js';

const SVG = 'http://www.w3.org/2000/svg';

export function arteTipo(idTipo, classe = '') {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('width', '24');
  svg.setAttribute('height', '24');
  svg.setAttribute('class', `arte-tipo ${classe}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  const caminho = document.createElementNS(SVG, 'path');
  caminho.setAttribute('d', DESENHOS[idTipo] ?? DESENHOS.normal);
  caminho.setAttribute('fill-rule', 'evenodd');
  svg.append(caminho);
  return svg;
}

export function pokebola(classe = '') {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('width', '44');
  svg.setAttribute('height', '44');
  svg.setAttribute('class', `pokebola ${classe}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    '<path class="pokebola__topo" d="M5 50a45 45 0 0 1 90 0z"/>' +
    '<path class="pokebola__base" d="M5 50a45 45 0 0 0 90 0z"/>' +
    '<path class="pokebola__faixa" d="M5.18 46H94.82A45 45 0 0 1 94.82 54H5.18A45 45 0 0 1 5.18 46z"/>' +
    '<circle class="pokebola__faixa" cx="50" cy="50" r="17"/>' +
    '<circle class="pokebola__base" cx="50" cy="50" r="12"/>' +
    '<circle class="pokebola__botao" cx="50" cy="50" r="8"/>';
  return svg;
}
