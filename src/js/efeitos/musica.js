const ARQUIVO = `${import.meta.env.BASE_URL}audio/batalha.mp3`;
const CHAVE_SOM = 'som-ativo';
const VOLUME_CHEIO = 0.9;
const VOLUME_FUNDO = 0.12;
const TEMPO_CHEIO_MS = 6000;
const TEMPO_RAMPA_MS = 3000;

let audio = null;
let espera = null;
let rampa = null;

function lerPreferencia() {
  try {
    return localStorage.getItem(CHAVE_SOM) !== 'nao';
  } catch {
    return true;
  }
}

let somLigado = lerPreferencia();

function prepararAudio() {
  if (audio) return;
  audio = new Audio(ARQUIVO);
  audio.loop = true;
  audio.preload = 'auto';
}

function limparTimers() {
  clearTimeout(espera);
  cancelAnimationFrame(rampa);
}

function baixarVolume() {
  const inicio = performance.now();
  const passo = (agora) => {
    const progresso = Math.min(1, (agora - inicio) / TEMPO_RAMPA_MS);
    audio.volume = VOLUME_CHEIO + (VOLUME_FUNDO - VOLUME_CHEIO) * progresso;
    if (progresso < 1) rampa = requestAnimationFrame(passo);
  };
  rampa = requestAnimationFrame(passo);
}

export function tocarBatalha() {
  prepararAudio();
  limparTimers();
  audio.currentTime = 0;
  audio.volume = VOLUME_CHEIO;
  audio.muted = !somLigado;
  audio.play().catch(() => {});
  espera = setTimeout(baixarVolume, TEMPO_CHEIO_MS);
}

export function pararMusica() {
  if (!audio || audio.paused) return;
  limparTimers();
  audio.pause();
}

export function somEstaLigado() {
  return somLigado;
}

export function alternarSom() {
  somLigado = !somLigado;
  try {
    localStorage.setItem(CHAVE_SOM, somLigado ? 'sim' : 'nao');
  } catch {
    // Sem armazenamento a escolha vale só até fechar o app.
  }
  if (audio) audio.muted = !somLigado;
  return somLigado;
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pararMusica();
});
