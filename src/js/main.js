import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import { Volume2, VolumeX } from 'lucide';
import { rotas, rotaNaoEncontrada } from './rotas/rotas.js';
import { montarMenu, marcarAtivo } from './navbar/navbar.js';
import { icone } from './componentes/icone.js';
import { pararMusica, alternarSom, somEstaLigado } from './efeitos/musica.js';

const app = document.querySelector('#app');
const menu = document.querySelector('#menu');
const botaoSom = document.querySelector('#botao-som');

function desenharBotaoSom() {
  const ligado = somEstaLigado();
  botaoSom.replaceChildren(icone(ligado ? Volume2 : VolumeX));
  botaoSom.setAttribute('aria-label', ligado ? 'Desligar música' : 'Ligar música');
}

function partes(caminho) {
  return caminho.split('/').filter(Boolean);
}

function extrairParametros(modelo, caminho) {
  const esperado = partes(modelo);
  const recebido = partes(caminho);
  if (esperado.length !== recebido.length) return null;

  const parametros = {};
  for (let i = 0; i < esperado.length; i++) {
    if (esperado[i].startsWith(':')) parametros[esperado[i].slice(1)] = decodeURIComponent(recebido[i]);
    else if (esperado[i] !== recebido[i]) return null;
  }
  return parametros;
}

function navegar() {
  const caminho = location.hash.slice(1) || '/';
  const rota = rotas.find((r) => extrairParametros(r.caminho, caminho)) ?? rotaNaoEncontrada;
  const parametros = rota.caminho ? extrairParametros(rota.caminho, caminho) : {};

  // Cada navegação ganha um contêiner novo; respostas atrasadas de telas antigas caem num nó fora da página.
  const tela = document.createElement('section');
  tela.className = 'tela';
  app.replaceChildren(tela);

  document.title = `${rota.titulo} | Pokédex de Estudo`;
  marcarAtivo(menu, rota.caminho);
  if (!rota.musica) pararMusica();
  window.scrollTo(0, 0);
  rota.tela(tela, parametros);
}

botaoSom.addEventListener('click', () => {
  alternarSom();
  desenharBotaoSom();
});
desenharBotaoSom();
montarMenu(menu);
window.addEventListener('hashchange', navegar);
navegar();
