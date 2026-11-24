import { Heart, Info, Users, UserRound } from 'lucide';
import { telaInicio } from '../paginas/inicio/inicio.js';
import { telaResultados } from '../paginas/resultados/resultados.js';
import { telaDetalhe } from '../paginas/detalhe/detalhe.js';
import { telaFavoritos } from '../paginas/favoritos/favoritos.js';
import { telaTime } from '../paginas/time/time.js';
import { telaPerfil } from '../paginas/perfil/perfil.js';
import { telaSobre } from '../paginas/sobre/sobre.js';
import { telaNaoEncontrada } from '../paginas/nao-encontrada/nao-encontrada.js';

export const rotas = [
  { caminho: '/', titulo: 'Início', menu: 3, destaque: true, tela: telaInicio },
  { caminho: '/resultados/:tipo', titulo: 'Resultados', tela: telaResultados, musica: true },
  { caminho: '/enfrentar/:id', titulo: 'Batalha', tela: telaResultados, musica: true },
  { caminho: '/detalhe/:id', titulo: 'Detalhe', tela: telaDetalhe },
  { caminho: '/time', titulo: 'Time', icone: Users, menu: 1, tela: telaTime },
  { caminho: '/favoritos', titulo: 'Favoritos', icone: Heart, menu: 2, tela: telaFavoritos },
  { caminho: '/perfil', titulo: 'Perfil', icone: UserRound, menu: 4, tela: telaPerfil },
  { caminho: '/sobre', titulo: 'Sobre', icone: Info, menu: 5, tela: telaSobre },
];

export const rotaNaoEncontrada = { caminho: null, titulo: 'Página não encontrada', tela: telaNaoEncontrada };
