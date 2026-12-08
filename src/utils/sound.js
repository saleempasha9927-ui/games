// Tiny WebAudio beeps (no audio files needed). Mute state persists.
import { load, save } from './storage.js';
let ctx; let muted = load('muted', false);
export const isMuted = () => muted;
export const toggleMute = () => { muted = !muted; save('muted', muted); return muted; };
export function beep(freq = 440, dur = 0.08, type = 'square') {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = 0.05;
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  } catch { /* audio unavailable */ }
}
