import './sobre.css';
import { Database, ExternalLink, Smartphone } from 'lucide';
import { criar } from '../../componentes/elemento.js';
import { icone } from '../../componentes/icone.js';
import { ultimaAtualizacao } from '../../servicos/cache.js';
import { formatarHora } from '../../util/formatar.js';

export function telaSobre(tela) {
  const atualizadoEm = ultimaAtualizacao();
  const textoAtualizacao = atualizadoEm ? formatarHora(atualizadoEm) : 'ainda sem dados';

  tela.replaceChildren(
    criar('h1', { classe: 'tela__titulo', texto: 'Sobre' }),
    criar('p', {
      classe: 'tela__subtitulo',
      texto: 'Este app responde "qual pokémon vence esse tipo?" para ajudar você a montar seu time de estudo.',
    }),
    criar('section', { classe: 'sobre__cartao' }, [
      criar('h2', { classe: 'sobre__titulo' }, [
        icone(Database),
        'Dados da PokéAPI',
      ]),
      criar('p', {
        classe: 'sobre__texto',
        texto: 'As informações de pokémons e tipos vêm da PokéAPI e ficam em cache no aparelho para consulta sem internet.',
      }),
      criar('p', {
        classe: 'sobre__atualizacao',
        texto: `Última atualização: ${textoAtualizacao}`,
      }),
      criar('a', {
        classe: 'sobre__link',
        href: 'https://pokeapi.co',
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        'https://pokeapi.co',
        icone(ExternalLink),
      ]),
    ]),
    criar('section', { classe: 'sobre__cartao' }, [
      criar('h2', { classe: 'sobre__titulo' }, [
        icone(Smartphone),
        'Favoritos no aparelho',
      ]),
      criar('p', {
        classe: 'sobre__texto',
        texto: 'Os pokémons favoritos ficam salvos no aparelho com o Capacitor Preferences e continuam disponíveis mesmo sem internet.',
      }),
    ]),
  );
}
