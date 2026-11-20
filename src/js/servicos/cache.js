const PREFIXO = 'cache:';
const CHAVE_ULTIMA = 'cache-ultima-atualizacao';

export function guardar(chave, dados) {
  const registro = { dados, atualizadoEm: Date.now() };
  try {
    localStorage.setItem(PREFIXO + chave, JSON.stringify(registro));
    localStorage.setItem(CHAVE_ULTIMA, String(registro.atualizadoEm));
  } catch {
    // Sem espaço no armazenamento: o app segue funcionando, só sem guardar esta resposta.
  }
  return registro;
}

export function ler(chave) {
  try {
    const texto = localStorage.getItem(PREFIXO + chave);
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function ultimaAtualizacao() {
  const valor = Number(localStorage.getItem(CHAVE_ULTIMA));
  return valor > 0 ? valor : null;
}
