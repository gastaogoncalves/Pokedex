import { LoaderCircle, CircleAlert, SearchX, WifiOff, RotateCw, CloudOff } from 'lucide';
import { criar } from './elemento.js';
import { icone } from './icone.js';
import { textoDoCache } from '../servicos/api.js';

function botaoTentar(aoTentar) {
  return criar('button', { classe: 'botao', type: 'button', aoClick: aoTentar }, [icone(RotateCw), 'Tentar de novo']);
}

export function mostrarCarregando(alvo, texto = 'Carregando...') {
  alvo.replaceChildren(
    criar('div', { classe: 'estado', role: 'status' }, [icone(LoaderCircle, 'girando'), criar('p', { texto })]),
  );
}

export function mostrarErro(alvo, mensagem, aoTentar) {
  alvo.replaceChildren(
    criar('div', { classe: 'estado estado--erro', role: 'alert' }, [
      icone(CircleAlert),
      criar('h2', { classe: 'estado__titulo', texto: 'Algo deu errado' }),
      criar('p', { texto: mensagem }),
      botaoTentar(aoTentar),
    ]),
  );
}

export function mostrarVazio(alvo, titulo, mensagem, acao) {
  alvo.replaceChildren(
    criar('div', { classe: 'estado' }, [
      icone(SearchX),
      criar('h2', { classe: 'estado__titulo', texto: titulo }),
      mensagem && criar('p', { texto: mensagem }),
      acao,
    ]),
  );
}

export function mostrarSemInternet(alvo, aoTentar) {
  alvo.replaceChildren(
    criar('div', { classe: 'estado', role: 'alert' }, [
      icone(WifiOff),
      criar('h2', { classe: 'estado__titulo', texto: 'Sem internet' }),
      criar('p', { texto: 'Ainda não há dados guardados para esta busca. Conecte-se e tente de novo.' }),
      botaoTentar(aoTentar),
    ]),
  );
}

export function mostrarFalha(alvo, erro, aoTentar) {
  if (erro.tipo === 'sem-internet') mostrarSemInternet(alvo, aoTentar);
  else mostrarErro(alvo, erro.message, aoTentar);
}

export function avisoCache(atualizadoEm) {
  return criar('p', { classe: 'aviso-cache', role: 'status' }, [
    icone(CloudOff),
    `Sem conexão. Mostrando ${textoDoCache(atualizadoEm)}.`,
  ]);
}
