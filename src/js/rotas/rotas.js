import { House, Heart, Info } from 'lucide';
import { telaInicio } from '../paginas/inicio/inicio.js';
import { telaResultados } from '../paginas/resultados/resultados.js';
import { telaDetalhe } from '../paginas/detalhe/detalhe.js';
import { telaFavoritos } from '../paginas/favoritos/favoritos.js';
import { telaSobre } from '../paginas/sobre/sobre.js';
import { telaNaoEncontrada } from '../paginas/nao-encontrada/nao-encontrada.js';

export const rotas = [
  { caminho: '/', titulo: 'Início', icone: House, noMenu: true, tela: telaInicio },
  { caminho: '/resultados/:tipo', titulo: 'Resultados', tela: telaResultados },
  { caminho: '/detalhe/:id', titulo: 'Detalhe', tela: telaDetalhe },
  { caminho: '/favoritos', titulo: 'Favoritos', icone: Heart, noMenu: true, tela: telaFavoritos },
  { caminho: '/sobre', titulo: 'Sobre', icone: Info, noMenu: true, tela: telaSobre },
];

export const rotaNaoEncontrada = { caminho: null, titulo: 'Página não encontrada', tela: telaNaoEncontrada };
