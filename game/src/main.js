// main.js — Twinpost Harbor: game state, input, HUD, and the frame loop.
// Two postcards of the same place arrive side by side; the right one was
// retouched. Find every change before the post boat leaves (the timer).
import { LEVELS, PANEL, starsFor } from './scenes.js';
import { box, disc, line, ring, rr, text } from './paint-kit.js';
import { sfx } from './sound.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const W = 1280, H = 720;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const state = {
screen: 'title',
level: 0,
found: new Set(),
foundAt: new Map(),
score: 0,
streak: 0,
bestStreak: 0,
mistakes: 0,
hints: 0,
hintReadyAt: 0,
hintUntil: 0,
hintId: null,
secondsLeft: 0,
message: '',
messageUntil: 0,
wrongMarks: [],
particles: [],
shakeUntil: 0,
cursor: { side: 0, x: 300, y: 250, active: false },
buttons: [],
lastTickSecond: -1,
stars: loadStars(),
};
let panelCache = [null, null];
function loadStars() {
try { return JSON.parse(localStorage.getItem('twinpost-stars') || '[]'); } catch { return []; }
}
function saveStars() {
try { localStorage.setItem('twinpost-stars', JSON.stringify(state.stars)); } catch { /* private mode */ }
}
function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }
function prerender() {
panelCache = [0, 1].map((variant) => {
const off = document.createElement('canvas');
off.width = PANEL.w; off.height = PANEL.h;
level().paint(off.getContext('2d'), variant);
return off;
});
}
function startLevel(index) {
state.level = index;
state.screen = 'play';
state.found = new Set();
state.foundAt = new Map();
state.score = 0;
state.streak = 0;
state.bestStreak = 0;
state.mistakes = 0;
state.hints = 0;
state.hintReadyAt = 0;
state.hintId = null;
state.secondsLeft = level().seconds;
state.wrongMarks = [];
state.particles = [];
state.message = level().blurb;
state.messageUntil = performance.now() + 4200;
state.lastTickSecond = -1;
prerender();
}
function say(msg, ms = 3200) {
state.message = msg;
state.messageUntil = performance.now() + ms;
}
function burst(x, y, accent) {
for (let i = 0; i < 22; i++) {
const a = (i / 22) * Math.PI * 2;
state.particles.push({
x, y, vx: Math.cos(a) * (60 + (i % 5) * 26), vy: Math.sin(a) * (60 + (i % 5) * 26) - 40,
born: performance.now(), life: 620, color: i % 3 ? accent : '#ffd970',
});
}
}
function guess(px, py, side) {
if (state.screen !== 'play') return;
const now = performance.now();
const hit = level().diffs.find((d) => !state.found.has(d.id)
&& Math.hypot(px - d.x, py - d.y) <= Math.max(d.r, 26));
if (hit) {
state.found.add(hit.id);
state.foundAt.set(hit.id, now);
state.streak++;
state.bestStreak = Math.max(state.bestStreak, state.streak);
const gained = 100 + (state.streak - 1) * 25;
state.score += gained;
say('Found: ' + hit.label + '  +' + gained);
sfx.found(state.streak);
burst(PANEL.leftX + hit.x, PANEL.y + hit.y, '#35d07f');
burst(PANEL.rightX + hit.x, PANEL.y + hit.y, '#35d07f');
if (remaining() === 0) completeLevel();
} else {
const already = level().diffs.some((d) => state.found.has(d.id)
&& Math.hypot(px - d.x, py - d.y) <= Math.max(d.r, 26));
if (already) { say('That one is already circled.'); return; }
state.mistakes++;
state.streak = 0;
state.score = Math.max(0, state.score - 30);
state.secondsLeft = Math.max(0, state.secondsLeft - 5);
state.shakeUntil = now + 320;
state.wrongMarks.push({ x: px, y: py, side, born: now });
say('No change there — the post boat edges closer. −5s');
sfx.wrong();
if (state.secondsLeft <= 0) failLevel();
}
}
function completeLevel() {
const bonus = Math.ceil(state.secondsLeft) * 5;
state.score += bonus;
state.screen = 'complete';
const stars = starsFor(state.secondsLeft, level().seconds, state.mistakes, state.hints);
state.earnedStars = stars;
state.timeBonus = bonus;
if ((state.stars[state.level] || 0) < stars) {
state.stars[state.level] = stars;
saveStars();
}
sfx.win();
}
function failLevel() {
state.screen = 'fail';
sfx.lose();
}
function useHint() {
const now = performance.now();
if (state.screen !== 'play' || now < state.hintReadyAt || remaining() === 0) return;
const open = level().diffs.filter((d) => !state.found.has(d.id));
const pick = open[Math.floor(Math.random() * open.length)];
state.hintId = pick.id;
state.hintUntil = now + 1700;
state.hintReadyAt = now + 12000;
state.hints++;
state.score = Math.max(0, state.score - 150);
say('The postmaster taps one corner of the card… −150');
sfx.hint();
}
// ---------- drawing ----------
function draw() {
const now = performance.now();
c.save();
if (now < state.shakeUntil) {
const k = (state.shakeUntil - now) / 320;
c.translate(Math.sin(now / 18) * 6 * k, Math.cos(now / 23) * 4 * k);
}
const bg = c.createLinearGradient(0, 0, 0, H);
bg.addColorStop(0, '#22315c'); bg.addColorStop(1, '#141d3a');
c.fillStyle = bg; c.fillRect(-12, -12, W + 24, H + 24);
state.buttons = [];
if (state.screen === 'title') drawTitle(now);
else drawPlay(now);
c.restore();
}
function drawTitle(now) {
text(c, 'TWINPOST HARBOR', W / 2, 86, 64, '#f6ead2');
text(c, 'Two postcards of the same place. One was retouched. Find every change.', W / 2, 136, 24, '#cdbd97', 'center', 'normal');
text(c, 'Click either picture · Arrow keys + Enter · H for a hint · Wrong guess −5 seconds', W / 2, 172, 19, '#9fb2d8', 'center', 'normal');
// preview strip: level 1, both panels, miniature
if (!panelCache[0] || state.level !== 0) { state.level = 0; prerender(); }
for (const [i, x] of [[0, 300], [1, 660]]) {
box(c, x - 8, 196, 336, 282, '#3a2c1c', 12);
c.drawImage(panelCache[i], x, 204, 320, 267);
}
ring(c, 300 + 536 * 320 / 600, 204 + 60 * 267 / 500, 20, '#35d07f', 5);
ring(c, 660 + 536 * 320 / 600, 204 + 60 * 267 / 500, 20, '#35d07f', 5);
text(c, 'spot it?', W / 2, 500, 20, '#ffd970');
// level cards
LEVELS.forEach((lv, i) => {
const x = 92 + (i % 3) * 376, y = 528 + Math.floor(i / 3) * 86;
const w = 352, h = 72;
box(c, x, y, w, h, '#2c3a66', 14);
c.strokeStyle = lv.accent; c.lineWidth = 3; rr(c, x, y, w, h, 14); c.stroke();
disc(c, x + 38, y + 36, 24, lv.accent);
text(c, String(i + 1), x + 38, y + 37, 26, '#16203e');
text(c, lv.name, x + 76, y + 24, 25, '#f6ead2', 'left');
text(c, lv.diffs.length + ' changes · ' + Math.floor(lv.seconds / 60) + ':' + String(lv.seconds % 60).padStart(2, '0'), x + 76, y + 52, 18, '#cdbd97', 'left', 'normal');
const earned = shot ? 0 : (state.stars[i] || 0);
for (let s = 0; s < 3; s++) starShape(x + w - 78 + s * 28, y + 36, 11, s < earned ? '#ffd970' : '#46557e');
state.buttons.push({ x, y, w, h, action: () => { sfx.click(); startLevel(i); } });
});
}
function starShape(x, y, r, fill) {
c.fillStyle = fill;
c.beginPath();
for (let i = 0; i < 10; i++) {
const a = -Math.PI / 2 + i * Math.PI / 5;
const rad = i % 2 ? r * 0.45 : r;
const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
}
c.closePath(); c.fill();
}
function drawPlay(now) {
const lv = level();
// HUD
text(c, lv.name, 28, 34, 34, '#f6ead2', 'left');
text(c, lv.place, 28, 68, 18, '#9fb2d8', 'left', 'normal');
// remaining counter — the big pill the whole game is about
const pillW = 300, pillX = W / 2 - pillW / 2;
box(c, pillX, 12, pillW, 62, remaining() <= 3 ? '#8a2e2e' : '#2e6b4f', 31);
c.strokeStyle = '#f6ead2'; c.lineWidth = 3; rr(c, pillX, 12, pillW, 62, 31); c.stroke();
text(c, remaining() + ' LEFT', W / 2 - 58, 44, 40, '#ffffff');
text(c, state.found.size + ' / ' + lv.diffs.length + ' found', W / 2 + 92, 44, 19, '#dff5e6');
// timer + score (right)
const secs = Math.max(0, Math.ceil(state.secondsLeft));
const clock = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
const urgent = secs <= 30 && state.screen === 'play';
text(c, clock, W - 28, 34, 38, urgent && Math.floor(now / 400) % 2 ? '#ff7b7b' : '#ffd970', 'right');
text(c, 'SCORE ' + state.score + (state.streak >= 2 ? '   STREAK x' + state.streak : ''), W - 28, 68, 19, '#cdbd97', 'right');
// time bar
box(c, 28, 84, W - 56, 9, '#2c3a66', 5);
const frac = Math.max(0, state.secondsLeft / lv.seconds);
box(c, 28, 84, (W - 56) * frac, 9, urgent ? '#e63946' : lv.accent, 5);
// panels in wooden frames
for (const [i, x] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
box(c, x - 9, PANEL.y - 9, PANEL.w + 18, PANEL.h + 18, '#3a2c1c', 14);
box(c, x - 4, PANEL.y - 4, PANEL.w + 8, PANEL.h + 8, '#6e5338', 10);
c.drawImage(panelCache[i], x, PANEL.y);
text(c, i === 0 ? 'ORIGINAL POSTCARD' : 'RETOUCHED COPY', x + PANEL.w / 2, PANEL.y + PANEL.h + 30, 17, '#9fb2d8');
}
// found markers on both panels
for (const d of lv.diffs) {
if (!state.found.has(d.id)) continue;
const age = now - (state.foundAt.get(d.id) || 0);
const pop = shot ? 1 : 1 + Math.max(0, 0.55 - age / 700);
for (const x0 of [PANEL.leftX, PANEL.rightX]) {
ring(c, x0 + d.x, PANEL.y + d.y, (d.r + 7) * pop, 'rgba(255,255,255,0.92)', 8);
ring(c, x0 + d.x, PANEL.y + d.y, (d.r + 7) * pop, '#35d07f', 4.5);
disc(c, x0 + d.x + (d.r + 7) * 0.72, PANEL.y + d.y - (d.r + 7) * 0.72, 11, '#35d07f');
text(c, '✓', x0 + d.x + (d.r + 7) * 0.72, PANEL.y + d.y - (d.r + 7) * 0.72 + 1, 14, '#ffffff');
}
}
// hint pulse
if (state.hintId && now < state.hintUntil) {
const d = lv.diffs.find((v) => v.id === state.hintId);
const k = 1 - (state.hintUntil - now) / 1700;
for (const x0 of [PANEL.leftX, PANEL.rightX]) {
ring(c, x0 + d.x, PANEL.y + d.y, 96 - k * 52, 'rgba(255,217,112,' + (0.95 - k * 0.4) + ')', 5);
disc(c, x0 + d.x, PANEL.y + d.y, 96 - k * 52, 'rgba(255,217,112,0.10)');
}
}
// wrong marks
state.wrongMarks = state.wrongMarks.filter((m) => now - m.born < 750);
for (const m of state.wrongMarks) {
const x0 = m.side === 0 ? PANEL.leftX : PANEL.rightX;
const a = 1 - (now - m.born) / 750;
line(c, x0 + m.x - 13, PANEL.y + m.y - 13, x0 + m.x + 13, PANEL.y + m.y + 13, 'rgba(230,57,70,' + a + ')', 6);
line(c, x0 + m.x + 13, PANEL.y + m.y - 13, x0 + m.x - 13, PANEL.y + m.y + 13, 'rgba(230,57,70,' + a + ')', 6);
}
// keyboard magnifier
if (state.cursor.active && state.screen === 'play') {
const x0 = state.cursor.side === 0 ? PANEL.leftX : PANEL.rightX;
const cx = x0 + state.cursor.x, cy = PANEL.y + state.cursor.y;
ring(c, cx, cy, 30, 'rgba(255,255,255,0.95)', 7);
ring(c, cx, cy, 30, '#f2c14e', 4);
line(c, cx + 21, cy + 21, cx + 42, cy + 42, '#f2c14e', 8);
disc(c, cx, cy, 3.5, '#f2c14e');
}
// particles
state.particles = state.particles.filter((p) => now - p.born < p.life);
for (const p of state.particles) {
const t = (now - p.born) / 1000;
disc(c, p.x + p.vx * t, p.y + p.vy * t + 190 * t * t, 4.2, p.color);
}
// bottom strip: progress dots, message, buttons
const dotsY = 668;
lv.diffs.forEach((d, i) => {
disc(c, 40 + i * 30, dotsY, 10, state.found.has(d.id) ? '#35d07f' : '#46557e');
if (state.found.has(d.id)) text(c, '✓', 40 + i * 30, dotsY + 1, 13, '#ffffff');
});
if (now < state.messageUntil) text(c, state.message, W / 2, 700, 20, '#f6ead2');
const hintCool = Math.max(0, Math.ceil((state.hintReadyAt - now) / 1000));
button(W - 392, 640, 150, 52, hintCool > 0 ? 'HINT ' + hintCool + 's' : 'HINT (H)', hintCool > 0 ? '#46557e' : '#b8860b', useHint);
button(W - 228, 640, 112, 52, 'RESTART', '#2c3a66', () => startLevel(state.level));
button(W - 104, 640, 76, 52, 'MENU', '#2c3a66', () => { state.screen = 'title'; state.level = 0; prerender(); });
if (state.screen === 'complete') drawComplete(now);
if (state.screen === 'fail') drawFail(now);
}
function button(x, y, w, h, label, fill, action) {
box(c, x, y, w, h, fill, 12);
c.strokeStyle = 'rgba(246,234,210,0.75)'; c.lineWidth = 2; rr(c, x, y, w, h, 12); c.stroke();
text(c, label, x + w / 2, y + h / 2 + 1, label.length > 7 ? 17 : 20, '#ffffff');
state.buttons.push({ x, y, w, h, action });
}
function overlayPanel() {
c.fillStyle = 'rgba(10,14,30,0.62)';
c.fillRect(0, 0, W, H);
box(c, W / 2 - 300, 168, 600, 384, '#f6ead2', 22);
c.strokeStyle = '#3a2c1c'; c.lineWidth = 5; rr(c, W / 2 - 300, 168, 600, 384, 22); c.stroke();
}
function drawComplete(now) {
overlayPanel();
text(c, 'POSTCARD SOLVED!', W / 2, 222, 44, '#2e6b4f');
text(c, level().name + ' — every change circled', W / 2, 262, 22, '#6e5338', 'center', 'normal');
for (let s = 0; s < 3; s++) {
const pop = shot ? 1 : Math.min(1, Math.max(0, (now % 4000) / 300 - s * 0.4));
starShape(W / 2 - 74 + s * 74, 322, 30 * (0.6 + 0.4 * pop), s < (state.earnedStars || 1) ? '#f2b705' : '#d8cbb0');
}
const secs = Math.max(0, Math.ceil(state.secondsLeft));
text(c, 'Time left ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0')
+ '  (+' + (state.timeBonus || 0) + ')   Mistakes ' + state.mistakes
+ '   Hints ' + state.hints + '   Best streak x' + state.bestStreak, W / 2, 378, 21, '#4a3a28', 'center', 'normal');
text(c, 'SCORE ' + state.score, W / 2, 420, 36, '#22315c');
if (state.level < LEVELS.length - 1) {
button(W / 2 - 230, 458, 210, 60, 'NEXT POSTCARD', '#2e6b4f', () => startLevel(state.level + 1));
button(W / 2 + 20, 458, 210, 60, 'MENU', '#2c3a66', () => { state.screen = 'title'; state.level = 0; prerender(); });
} else {
text(c, 'That was the last post — you are Twinpost Harbor’s sharpest eye.', W / 2, 452, 20, '#6e5338', 'center', 'normal');
button(W / 2 - 110, 472, 220, 60, 'MENU', '#2c3a66', () => { state.screen = 'title'; state.level = 0; prerender(); });
}
}
function drawFail(now) {
overlayPanel();
text(c, 'THE POST BOAT LEFT…', W / 2, 238, 42, '#8a2e2e');
text(c, remaining() + ' change' + (remaining() === 1 ? '' : 's') + ' still hiding in ' + level().name + '.', W / 2, 292, 24, '#6e5338', 'center', 'normal');
// reveal the missed ones, gently
for (const d of level().diffs) {
if (state.found.has(d.id)) continue;
for (const x0 of [PANEL.leftX, PANEL.rightX]) {
ring(c, x0 + d.x, PANEL.y + d.y, d.r + 7, 'rgba(255,217,112,0.95)', 4);
}
}
text(c, 'The missed changes glow gold. Look once, then try again.', W / 2, 348, 21, '#4a3a28', 'center', 'normal');
text(c, 'SCORE ' + state.score, W / 2, 402, 34, '#22315c');
button(W / 2 - 230, 448, 210, 60, 'TRY AGAIN', '#2e6b4f', () => startLevel(state.level));
button(W / 2 + 20, 448, 210, 60, 'MENU', '#2c3a66', () => { state.screen = 'title'; state.level = 0; prerender(); });
}
// ---------- input ----------
function toGame(ev) {
const rect = canvas.getBoundingClientRect();
return {
x: (ev.clientX - rect.left) * W / rect.width,
y: (ev.clientY - rect.top) * H / rect.height,
};
}
canvas.addEventListener('pointerdown', (ev) => {
ev.preventDefault();
canvas.focus();
const p = toGame(ev);
for (const b of state.buttons) {
if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { b.action(); return; }
}
if (state.screen !== 'play') return;
for (const [side, x0] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
if (p.x >= x0 && p.x < x0 + PANEL.w && p.y >= PANEL.y && p.y < PANEL.y + PANEL.h) {
state.cursor = { side, x: p.x - x0, y: p.y - PANEL.y, active: state.cursor.active };
guess(p.x - x0, p.y - PANEL.y, side);
return;
}
}
});
window.addEventListener('keydown', (ev) => {
const key = ev.key;
if (state.screen === 'title' && key >= '1' && key <= '6') { startLevel(Number(key) - 1); return; }
if (key === 'Escape') { state.screen = 'title'; state.level = 0; prerender(); return; }
if (state.screen === 'complete' && (key === 'Enter' || key === 'n' || key === 'N')) {
if (state.level < LEVELS.length - 1) startLevel(state.level + 1);
return;
}
if (state.screen === 'fail' && key === 'Enter') { startLevel(state.level); return; }
if (state.screen !== 'play') return;
const step = ev.shiftKey ? 52 : 20;
const cur = state.cursor;
if (key.startsWith('Arrow')) {
ev.preventDefault();
cur.active = true;
if (key === 'ArrowLeft') cur.x -= step;
if (key === 'ArrowRight') cur.x += step;
if (key === 'ArrowUp') cur.y -= step;
if (key === 'ArrowDown') cur.y += step;
cur.x = Math.max(8, Math.min(PANEL.w - 8, cur.x));
cur.y = Math.max(8, Math.min(PANEL.h - 8, cur.y));
} else if (key === 'Tab') {
ev.preventDefault();
cur.active = true;
cur.side = 1 - cur.side;
} else if (key === 'Enter' || key === ' ') {
ev.preventDefault();
cur.active = true;
guess(cur.x, cur.y, cur.side);
} else if (key === 'h' || key === 'H') useHint();
else if (key === 'r' || key === 'R') startLevel(state.level);
});
// ---------- loop ----------
let lastFrame = performance.now();
function frame(now) {
const dt = Math.min(0.1, (now - lastFrame) / 1000);
lastFrame = now;
if (state.screen === 'play' && !shot) {
state.secondsLeft -= dt;
const secs = Math.ceil(state.secondsLeft);
if (secs <= 10 && secs >= 1 && secs !== state.lastTickSecond) {
state.lastTickSecond = secs;
sfx.tick();
}
if (state.secondsLeft <= 0) { state.secondsLeft = 0; failLevel(); }
}
draw();
requestAnimationFrame(frame);
}
// ---------- screenshot setups (real game states, frozen for the camera) ----------
function setupShot() {
if (!shot) {
const lv = Number(params.get('level'));
if (lv >= 1 && lv <= LEVELS.length) startLevel(lv - 1);
else prerender();
return;
}
if (shot === 'title') { state.screen = 'title'; state.level = 0; prerender(); return; }
if (shot === 'cover') {
startLevel(3);
for (const id of ['scarf', 'ornament', 'smoke', 'sled']) {
state.found.add(id); state.foundAt.set(id, performance.now() - 5000);
}
state.score = 1450; state.streak = 4; state.bestStreak = 4;
state.secondsLeft = 83;
say('Found: The snowman swapped his scarf  +175', 60000);
return;
}
if (shot === 'play') {
startLevel(0);
for (const id of ['flag', 'sail']) {
state.found.add(id); state.foundAt.set(id, performance.now() - 5000);
}
state.score = 225; state.streak = 2; state.secondsLeft = 118;
say('Found: The sail lost its stripes  +125', 60000);
return;
}
if (shot === 'complete') {
startLevel(1);
for (const d of level().diffs) {
state.found.add(d.id); state.foundAt.set(d.id, performance.now() - 5000);
}
state.secondsLeft = 64; state.mistakes = 1; state.hints = 0;
state.bestStreak = 6; state.score = 1180;
completeLevel();
return;
}
prerender();
}
setupShot();
requestAnimationFrame(frame);
