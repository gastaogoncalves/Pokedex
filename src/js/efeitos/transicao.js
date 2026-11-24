import { tocarBatalha } from './musica.js';

const FAIXAS = 8;
let emAndamento = false;

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

export async function iniciarBatalha(destino) {
  if (emAndamento) return;
  emAndamento = true;
  tocarBatalha();

  // Com movimento reduzido saem só os flashes; as faixas continuam, sem piscar.
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const atrasoFaixas = reduzirMovimento ? 0 : 900;
  const camada = document.createElement('div');
  camada.className = 'transicao';
  camada.setAttribute('aria-hidden', 'true');

  if (!reduzirMovimento) {
    camada.append(Object.assign(document.createElement('div'), { className: 'transicao__flash' }));
  }
  const faixas = Object.assign(document.createElement('div'), { className: 'transicao__faixas' });
  for (let i = 0; i < FAIXAS; i++) {
    const faixa = document.createElement('span');
    faixa.className = 'transicao__faixa';
    faixa.style.animationDelay = `${atrasoFaixas + i * 45}ms`;
    faixas.append(faixa);
  }
  camada.append(faixas);

  document.body.append(camada);
  await esperar(atrasoFaixas + 600);
  location.hash = destino;
  await esperar(150);
  camada.classList.add('transicao--saindo');
  await esperar(450);
  camada.remove();
  emAndamento = false;
}
