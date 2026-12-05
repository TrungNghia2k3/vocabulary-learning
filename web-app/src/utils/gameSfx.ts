// Lightweight procedural Web Audio SFX for vocabulary mini-games (zero external audio files, iOS Safari safe)

let audioCtx: AudioContext | null = null;
const SFX_MUTE_KEY = 'vocabStudio:gameSfxMuted';

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSfxMuted(): boolean {
  try {
    return localStorage.getItem(SFX_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSfxMuted(muted: boolean): void {
  try {
    localStorage.setItem(SFX_MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delaySec = 0,
  endFreq?: number
) {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq && endFreq > 0) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Pleasant ascending pentatonic chime that pitches up as combo rises */
export function playMatchChime(combo = 1): void {
  const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
  const base = pentatonic[Math.min(Math.max(0, combo - 1), pentatonic.length - 1)];
  playTone(base, 0.14, 'triangle', 0.15, 0);
  playTone(base * 1.25, 0.2, 'sine', 0.13, 0.06);
}

/** Soft low thud on wrong answer / mismatch */
export function playErrorThud(): void {
  playTone(210, 0.16, 'sawtooth', 0.09, 0, 135);
  playTone(155, 0.18, 'triangle', 0.1, 0.06, 110);
}

/** Crisp tap click for selecting a tile */
export function playTileTap(): void {
  playTone(460, 0.055, 'sine', 0.07, 0, 520);
}

/** RPG normal sword strike */
export function playAttackHit(): void {
  playTone(340, 0.09, 'sawtooth', 0.1, 0, 160);
  playTone(620, 0.12, 'triangle', 0.12, 0.03, 780);
}

/** RPG critical strike / Ultimate hit */
export function playCritHit(): void {
  playTone(523.25, 0.1, 'triangle', 0.15, 0);
  playTone(783.99, 0.12, 'triangle', 0.15, 0.05);
  playTone(1046.5, 0.24, 'sine', 0.16, 0.11);
}

/** Player takes damage */
export function playPlayerHurt(): void {
  playTone(260, 0.14, 'sawtooth', 0.11, 0, 120);
  playTone(170, 0.2, 'square', 0.07, 0.08, 95);
}

/** Victory / Stage Clear fanfare */
export function playVictoryFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.15, idx * 0.09);
  });
}

/** Level Up bright arpeggio */
export function playLevelUp(): void {
  const notes = [523.25, 659.25, 783.99, 987.77, 1318.51];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.5 : 0.12, 'sine', 0.14, idx * 0.075);
  });
}
