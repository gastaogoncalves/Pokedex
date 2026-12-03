import { Heart } from 'lucide';
import { criar } from './elemento.js';
import { icone } from './icone.js';
import { ehFavorito, alternarFavorito } from '../servicos/favoritos.js';

// obterDados devolve o pokémon completo (com tipos e imagens) só na hora de salvar, para a lista não precisar carregar tudo antes.
export function botaoFavorito(pokemon, obterDados = async () => pokemon, classeExtra = '') {
  const botao = criar('button', { classe: `botao-favorito ${classeExtra}`.trim(), type: 'button' }, [icone(Heart)]);

  function desenhar(salvo) {
    botao.setAttribute('aria-pressed', String(salvo));
    botao.setAttribute('aria-label', salvo ? `Remover ${pokemon.nome} dos favoritos` : `Salvar ${pokemon.nome} nos favoritos`);
  }

  botao.addEventListener('click', async () => {
    botao.disabled = true;
    try {
      desenhar(await alternarFavorito(await obterDados()));
    } catch {
      botao.setAttribute('aria-label', `Não foi possível salvar ${pokemon.nome}. Tente de novo.`);
    } finally {
      botao.disabled = false;
    }
  });

  desenhar(false);
  ehFavorito(pokemon.id).then(desenhar).catch(() => {});
  return botao;
}
