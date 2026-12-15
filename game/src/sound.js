// sound.js — tiny WebAudio chimes, synthesized live; no audio files, no network.
let ctx = null;
function ensure() {
if (!ctx) {
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
ctx = new AC();
}
if (ctx.state === 'suspended') ctx.resume();
return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
const ac = ensure();
if (!ac) return;
const osc = ac.createOscillator();
const amp = ac.createGain();
osc.type = type;
osc.frequency.value = freq;
const t = ac.currentTime + at;
amp.gain.setValueAtTime(0.0001, t);
amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
osc.connect(amp).connect(ac.destination);
osc.start(t);
osc.stop(t + dur + 0.05);
}
export const sfx = {
found(streak) {
const base = 660 + Math.min(streak, 8) * 55;
tone(base, 0, 0.22);
tone(base * 1.5, 0.07, 0.3);
},
wrong() { tone(160, 0, 0.22, 'triangle', 0.14); tone(118, 0.05, 0.26, 'triangle', 0.12); },
hint() { tone(1180, 0, 0.16); tone(1560, 0.09, 0.22); },
tick() { tone(980, 0, 0.07, 'square', 0.05); },
win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.42)); },
lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle')); },
click() { tone(740, 0, 0.08, 'triangle', 0.08); },
};
