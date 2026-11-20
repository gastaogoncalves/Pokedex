import { pokebola } from '../componentes/arte-tipo.js';

const DURACAO_MS = 1100;
let girando = false;

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

export async function girarPokebola(destino) {
  if (girando) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    location.hash = destino;
    return;
  }
  girando = true;

  const camada = document.createElement('div');
  camada.className = 'giro';
  camada.setAttribute('aria-hidden', 'true');
  const palco = document.createElement('div');
  palco.className = 'giro__palco';
  for (let i = 1; i <= 3; i++) {
    const anel = document.createElement('span');
    anel.className = `giro__anel giro__anel--${i}`;
    palco.append(anel);
  }
  palco.append(pokebola('giro__bola'));
  camada.append(palco);
  document.body.append(camada);

  await esperar(DURACAO_MS);
  location.hash = destino;
  camada.classList.add('giro--saindo');
  await esperar(250);
  camada.remove();
  girando = false;
}
