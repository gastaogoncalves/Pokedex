import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import { rotas, rotaNaoEncontrada } from './rotas/rotas.js';
import { montarMenu, marcarAtivo } from './navbar/navbar.js';

const app = document.querySelector('#app');
const menu = document.querySelector('#menu');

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

  const tela = document.createElement('section');
  tela.className = 'tela';
  app.replaceChildren(tela);

  document.title = `${rota.titulo} | Pokédex de Estudo`;
  marcarAtivo(menu, rota.caminho);
  window.scrollTo(0, 0);
  rota.tela(tela, parametros);
}

montarMenu(menu);
window.addEventListener('hashchange', navegar);
navegar();
