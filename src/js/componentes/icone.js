import { createElement } from 'lucide';

export function icone(desenho, classeExtra = '') {
  const svg = createElement(desenho);
  svg.setAttribute('class', `icone ${classeExtra}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}
