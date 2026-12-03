import { HeartOff } from 'lucide';
import './favoritos.css';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';
import { cartaoPokemon } from '../../componentes/cartao-pokemon.js';
import { mostrarCarregando, mostrarErro } from '../../componentes/estados.js';
import { listarFavoritos } from '../../servicos/favoritos.js';

export function telaFavoritos(tela) {
  const corpo = criar('div', { classe: 'favoritos' });
  tela.append(
    criar('div', { classe: 'favoritos__cabecalho' }, [
      criar('h1', { classe: 'tela__titulo', texto: 'Favoritos' }),
      criar('p', { classe: 'tela__subtitulo', texto: 'Pokémons que você salvou neste aparelho.' }),
    ]),
    corpo,
  );

  async function carregar() {
    mostrarCarregando(corpo, 'Abrindo seus favoritos...');
    try {
      const favoritos = await listarFavoritos();
      if (favoritos.length === 0) {
        corpo.replaceChildren(
          criar('div', { classe: 'estado' }, [
            icone(HeartOff),
            criar('h2', { classe: 'estado__titulo', texto: 'Nenhum favorito ainda' }),
            criar('p', { texto: 'Abra um pokémon e toque em "Salvar nos favoritos".' }),
            criar('a', { classe: 'botao', href: '#/', texto: 'Buscar pokémons' }),
          ]),
        );
        return;
      }
      const ordenados = [...favoritos].sort((a, b) => a.id - b.id);
      corpo.replaceChildren(
        criar('ul', { classe: 'grade-pokemon' }, ordenados.map(cartaoPokemon)),
      );
    } catch {
      mostrarErro(corpo, 'Não foi possível ler os favoritos guardados no aparelho.', carregar);
    }
  }

  carregar();
}
