import { Search } from 'lucide';
import './inicio.css';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';

export function telaInicio(tela) {
  const formulario = criar(
    'form',
    { classe: 'busca', role: 'search', aoSubmit: (evento) => evento.preventDefault() },
    [
      criar('label', { classe: 'busca__rotulo', for: 'campo-busca', texto: 'Quem você vai enfrentar?' }),
      criar('div', { classe: 'busca__linha' }, [
        criar('input', {
          id: 'campo-busca',
          classe: 'busca__campo',
          type: 'search',
          placeholder: 'Nome ou número do pokémon',
          autocomplete: 'off',
        }),
        criar('button', { classe: 'botao', type: 'submit', 'aria-label': 'Buscar' }, [icone(Search)]),
      ]),
    ],
  );

  tela.append(
    criar('div', { classe: 'inicio__cabecalho' }, [
      criar('h1', { classe: 'inicio__titulo', texto: 'Pokédex' }),
      criar('p', { classe: 'inicio__pergunta', texto: 'Qual pokémon vence esse tipo?' }),
      criar('p', { classe: 'tela__subtitulo', texto: 'Escolha o adversário e veja quem causa mais dano contra ele.' }),
    ]),
    formulario,
  );
}
