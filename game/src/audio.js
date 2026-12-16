// Tiny WebAudio chimes — a music-box for found differences, a soft wooden
// knock for mistakes, and a little arpeggio when a scene is complete.
// Everything is synthesised; no audio files ship with the game.

let ctx = null;
let enabled = true;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { at = 0, dur = 0.35, type = 'sine', gain = 0.16 } = {}) {
  const ac = ensureCtx();
  if (!ac || !enabled) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureCtx();
}
export function soundEnabled() { return enabled; }

/** A found difference: two music-box notes, rising with the combo. */
export function playFound(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, { dur: 0.4, gain: 0.15 });
  tone(base * 1.5, { at: 0.09, dur: 0.5, gain: 0.13 });
  tone(base * 3, { at: 0.09, dur: 0.22, gain: 0.035 });
}

/** A wrong click: a low wooden knock, never a buzzer. */
export function playMiss() {
  tone(147, { dur: 0.16, type: 'triangle', gain: 0.2 });
  tone(98, { at: 0.02, dur: 0.2, type: 'sine', gain: 0.14 });
}

/** Hint requested: a questioning little glissando. */
export function playHint() {
  tone(880, { dur: 0.18, gain: 0.09 });
  tone(1175, { at: 0.1, dur: 0.26, gain: 0.09 });
}

/** Scene complete: a short clockwork waltz arpeggio. */
export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((f, i) => tone(f, { at: i * 0.13, dur: 0.55, gain: 0.14 }));
  tone(261.63, { dur: 1.1, type: 'triangle', gain: 0.1 });
  tone(392, { at: 0.26, dur: 0.9, type: 'triangle', gain: 0.08 });
}

/** Time ran out: the cabinet locks with three descending ticks. */
export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, { at: i * 0.22, dur: 0.4, type: 'triangle', gain: 0.14 }));
}

/** UI click. */
export function playClick() {
  tone(990, { dur: 0.08, gain: 0.05 });
}
