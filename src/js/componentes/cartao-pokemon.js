import { criar } from './elemento.js';
import { iconeDoTipo, idDoTipo } from '../servicos/tipos.js';
import { formatarNome, formatarNumero } from '../util/formatar.js';

export function iconeTipo(tipo, sufixo = '') {
  const imagem = criar('img', { classe: 'icone-tipo__imagem', src: iconeDoTipo(idDoTipo(tipo)), alt: tipo.nome, title: tipo.nome });
  if (!sufixo) return criar('span', { classe: 'icone-tipo' }, [imagem]);
  return criar('span', { classe: 'icone-tipo icone-tipo--com-texto' }, [imagem, criar('span', { classe: 'icone-tipo__texto', texto: sufixo })]);
}

export function seloTipoIcone(tipo, sufixo = '') {
  const id = idDoTipo(tipo);
  return criar('span', { classe: `selo-tipo cor-tipo--${id}`, title: tipo.nome }, [
    criar('img', { classe: 'selo-tipo__icone', src: iconeDoTipo(id), alt: '' }),
    criar('span', { texto: `${formatarNome(id)}${sufixo}` }),
  ]);
}

export function cartaoPokemon({ id, nome, imagem, miniatura, tipos = [], vantagens }) {
  const selos = vantagens
    ? vantagens.map((v) => seloTipoIcone(v, ` ×${v.multiplicador}`))
    : tipos.map((t) => seloTipoIcone(t));

  return criar('li', {}, [
    criar('a', { classe: 'cartao-pkm', href: `#/detalhe/${id}` }, [
      criar('span', { classe: 'cartao-pkm__numero', texto: formatarNumero(id) }),
      criar('span', { classe: 'cartao-pkm__nome', texto: nome }),
      criar('div', { classe: 'cartao-pkm__corpo' }, [criar('div', { classe: 'cartao-pkm__tipos' }, selos)]),
      criar('img', { classe: 'cartao-pkm__imagem pixel', src: miniatura ?? imagem, alt: '', loading: 'lazy' }),
    ]),
  ]);
}
