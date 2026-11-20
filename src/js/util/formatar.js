export function formatarNumero(id) {
  return `#${String(id).padStart(3, '0')}`;
}

export function formatarNome(nomeApi) {
  return nomeApi
    .split('-')
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(' ');
}

export function formatarHora(timestamp) {
  const data = new Date(timestamp);
  const hora = `${String(data.getHours()).padStart(2, '0')}h${String(data.getMinutes()).padStart(2, '0')}`;
  const hoje = new Date();
  if (data.toDateString() === hoje.toDateString()) return hora;
  const dia = `${String(data.getDate()).padStart(2, '0')}/${String(data.getMonth() + 1).padStart(2, '0')}`;
  return `${dia} às ${hora}`;
}

export function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase();
}
