export function criar(tag, atributos = {}, filhos = []) {
  const el = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) {
    if (valor === undefined || valor === null || valor === false) continue;
    if (nome === 'classe') el.className = valor;
    else if (nome === 'texto') el.textContent = valor;
    else if (nome.startsWith('ao')) el.addEventListener(nome.slice(2).toLowerCase(), valor);
    else el.setAttribute(nome, valor === true ? '' : valor);
  }
  el.append(...[].concat(filhos).filter((f) => f !== null && f !== undefined && f !== false));
  return el;
}
