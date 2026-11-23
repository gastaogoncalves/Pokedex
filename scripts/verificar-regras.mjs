// Confere as regras da prova que dá para checar lendo os arquivos (docs/PROVA.md).
// Uso: npm run verificar. Sai com código 1 se alguma regra quebrar.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const SRC = join(RAIZ, 'src');
const API = join('src', 'js', 'servicos', 'api.js');
const TOKENS = join('src', 'css', 'tokens.css');

function arquivos(pasta) {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    return statSync(caminho).isDirectory() ? arquivos(caminho) : [caminho];
  });
}

function semComentarios(texto, ehCss) {
  const bloco = texto.replace(/\/\*[\s\S]*?\*\//g, (trecho) => trecho.replace(/[^\n]/g, ' '));
  return ehCss ? bloco : bloco.replace(/(^|[^:])\/\/.*$/gm, '$1');
}

const regras = [
  {
    codigo: 'A1',
    descricao: 'fetch só em servicos/api.js (penalidade: P2 pela metade)',
    vale: (arq) => arq.endsWith('.js') && arq !== API,
    padrao: /\bfetch\s*\(/,
  },
  {
    codigo: 'A5',
    descricao: 'nenhuma chave de API ou token no código (penalidade: P2 zerado)',
    vale: (arq) => /\.(js|html|json)$/.test(arq),
    padrao: /(api[_-]?key|apikey|access[_-]?token|secret|bearer\s+[a-z0-9])/i,
  },
  {
    codigo: 'L1',
    descricao: 'nada de display: grid ou propriedades grid-* (penalidade: P7 zerado)',
    vale: (arq) => arq.endsWith('.css') || arq.endsWith('.js'),
    padrao: /display\s*:\s*(inline-)?grid|\bgrid-(template|area|column|row|auto)/,
  },
  {
    codigo: 'L3',
    descricao: 'cores só de tokens.css (use var(--cor-...))',
    vale: (arq) => arq.endsWith('.css') && arq !== TOKENS,
    padrao: /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|oklab|lab|lch)\s*\(|:\s*(white|black)\s*;/i,
  },
  {
    codigo: 'SEM-FRAMEWORK',
    descricao: 'sem framework de CSS ou JS',
    vale: (arq) => /\.(js|html|css)$/.test(arq),
    padrao: /from\s+['"](react|vue|svelte|jquery|@angular\/|bootstrap|tailwindcss)|@tailwind|bootstrap(\.min)?\.css/,
  },
];

const falhas = [];
for (const absoluto of arquivos(SRC)) {
  const arq = relative(RAIZ, absoluto);
  if (!/\.(js|css|html|json)$/.test(arq)) continue;
  const texto = semComentarios(readFileSync(absoluto, 'utf8'), arq.endsWith('.css'));
  texto.split('\n').forEach((linha, i) => {
    for (const regra of regras) {
      if (regra.vale(arq) && regra.padrao.test(linha)) {
        falhas.push(`[${regra.codigo}] ${arq}:${i + 1}  ${linha.trim()}\n        → ${regra.descricao}`);
      }
    }
  });
}

const pacote = JSON.parse(readFileSync(join(RAIZ, 'package.json'), 'utf8'));
const dependencias = Object.keys({ ...pacote.dependencies, ...pacote.devDependencies });
const proibidas = dependencias.filter((d) => /^(react|vue|svelte|jquery|bootstrap|tailwindcss|@angular\/)/.test(d));
for (const d of proibidas) falhas.push(`[SEM-FRAMEWORK] package.json  dependência proibida: ${d}`);

// .claude/skills é a fonte; .agents/skills é a cópia para Codex, Antigravity e outros agentes.
const SKILLS = join(RAIZ, '.claude', 'skills');
const COPIA = join(RAIZ, '.agents', 'skills');
for (const absoluto of arquivos(SKILLS)) {
  const caminho = relative(SKILLS, absoluto);
  let copia = null;
  try {
    copia = readFileSync(join(COPIA, caminho), 'utf8');
  } catch {
    // sem cópia: cai no aviso abaixo
  }
  if (copia !== readFileSync(absoluto, 'utf8')) {
    falhas.push(`[SKILLS] .agents/skills/${caminho} difere de .claude/skills/${caminho}\n        → copie de novo: cp -r .claude/skills/. .agents/skills/`);
  }
}

if (falhas.length) {
  console.error(`✗ ${falhas.length} problema(s) com as regras da prova:\n`);
  console.error(falhas.join('\n\n'));
  console.error('\nVeja docs/PROVA.md e AGENTS.md.');
  process.exit(1);
}
console.log('✓ Regras da prova ok: A1 (fetch), A5 (chaves), L1 (grid), L3 (cores), sem framework.');
console.log('  Confira à mão: L2 (tamanho fixo em filho flex), L4 (360 px) e os 4 estados (A3).');
