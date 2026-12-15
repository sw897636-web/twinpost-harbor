// paint-market.js — the Lantern Night Market scene (level 2).
import { box, disc, lampPost, line, ring, seeded, sky, stars, text, tri, windowPane } from './paint-kit.js';

export const MARKET_DIFFS = [
{ id: 'moon', x: 520, y: 66, r: 34, label: 'The moon lost its bite' },
{ id: 'lantern', x: 150, y: 118, r: 30, label: 'A lantern changed colour' },
{ id: 'awning', x: 105, y: 205, r: 42, label: 'The awning stripes changed' },
{ id: 'cat', x: 468, y: 392, r: 32, label: 'The market cat wandered off' },
{ id: 'jars', x: 330, y: 330, r: 34, label: 'One spice jar is missing' },
{ id: 'sign', x: 300, y: 178, r: 38, label: 'The TEA sign lost a letter' },
{ id: 'oranges', x: 88, y: 356, r: 34, label: 'The oranges became apples' },
{ id: 'wheel', x: 540, y: 430, r: 34, label: 'The cart wheel lost its spokes' },
];
export function paintMarket(c, variant) {
const changed = (id) => variant === 1 && MARKET_DIFFS.some((d) => d.id === id);
sky(c, '#1d2447', '#4a2c5e');
stars(c, 99, 70, 220);
disc(c, 520, 66, 30, '#f6ead2');
if (!changed('moon')) disc(c, 536, 56, 26, '#232a52');
disc(c, 508, 78, 5, '#e3d3ae'); disc(c, 530, 84, 4, '#e3d3ae');
// rooftops behind the stalls
for (const [x, w, h, col] of [[-10, 150, 150, '#2e3358'], [130, 130, 185, '#353b66'], [255, 150, 140, '#2a3054'], [400, 120, 175, '#333a64'], [515, 110, 135, '#2e3358']]) {
box(c, x, 300 - h, w, h, col);
tri(c, x - 6, 302 - h, x + w + 6, 302 - h, x + w / 2, 262 - h, '#1c2142');
}
const rnd = seeded(12);
for (let i = 0; i < 26; i++) windowPane(c, 14 + rnd() * 560, 140 + rnd() * 130, 13, 17, rnd() > 0.35);
// hanging lantern strings
for (const [y0, sag] of [[96, 44], [140, 36]]) {
c.strokeStyle = 'rgba(10,10,26,0.8)'; c.lineWidth = 2;
c.beginPath(); c.moveTo(-6, y0); c.quadraticCurveTo(300, y0 + sag * 2, 606, y0); c.stroke();
for (let i = 0; i < 11; i++) {
const t = (i + 0.5) / 11;
const x = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * 300 + t * t * 606;
const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
const cols = ['#ff6b6b', '#ffca5f', '#ff8fa3', '#7fe0c3'];
const col = changed('lantern') && y0 === 96 && i === 2 ? '#8ecae6' : cols[(i + (y0 > 100 ? 1 : 0)) % 4];
lantern(c, x, y + 16, col);
}
}
// ground
box(c, 0, 408, 600, 92, '#3a2c4e');
for (let x = 0; x < 600; x += 46) line(c, x, 408, x - 18, 500, 'rgba(255,220,170,0.10)', 3);
box(c, 0, 404, 600, 8, '#57406e');
// three stalls
stall(c, 28, 196, 176, changed('awning') ? '#2a9d8f' : '#e63946', '#f6f1e4');
stall(c, 222, 210, 160, '#f2a541', '#7a2e4e');
stall(c, 398, 196, 176, '#4361a8', '#f6f1e4');
// TEA sign over the middle stall
box(c, 252, 158, 96, 40, '#5a3d24', 6);
c.strokeStyle = '#f2c14e'; c.lineWidth = 3; c.strokeRect(257, 163, 86, 30);
text(c, changed('sign') ? 'TE' : 'TEA', 300, 179, 27, '#ffd970');
// goods: fruit pyramid (left stall)
const fruit = changed('oranges') ? '#d64541' : '#f28c28';
for (let row = 0; row < 3; row++) {
for (let i = 0; i < 4 - row; i++) {
disc(c, 62 + i * 26 + row * 13, 368 - row * 20, 13, fruit);
disc(c, 58 + i * 26 + row * 13, 363 - row * 20, 4, 'rgba(255,255,255,0.45)');
}
}
box(c, 44, 378, 112, 16, '#8a6a3e', 3);
// hanging cloth bolts (left stall)
for (let i = 0; i < 4; i++) {
box(c, 146 + i * 15, 252, 12, 74, ['#ff8fa3', '#7fe0c3', '#8ecae6', '#f2c14e'][i], 4);
}
// spice jars (middle stall)
const jarCols = ['#e63946', '#f2a541', '#2a9d8f', '#b565d8', '#f2c14e'];
for (let i = 0; i < 5; i++) {
if (changed('jars') && i === 2) continue;
jar(c, 252 + i * 30, 318, jarCols[i]);
}
for (let i = 0; i < 4; i++) jar(c, 266 + i * 30, 362, jarCols[(i + 2) % 5]);
// bread + bottles (right stall)
for (let i = 0; i < 4; i++) {
c.fillStyle = '#e0aa6e';
c.beginPath(); c.ellipse(436 + i * 34, 352, 17, 10, -0.25, 0, Math.PI * 2); c.fill();
line(c, 428 + i * 34, 348, 444 + i * 34, 356, '#b87f45', 2.5);
}
for (let i = 0; i < 5; i++) {
box(c, 428 + i * 27, 292, 13, 34, ['#2a7f76', '#7a2e4e', '#4361a8', '#2a7f76', '#b84a39'][i], 4);
box(c, 432 + i * 27, 282, 5, 12, '#3a3a4a');
}
lampPost(c, 212, 430, 84);
lampPost(c, 392, 430, 84);
// cat on a crate
box(c, 436, 404, 62, 34, '#8a6a3e', 3);
line(c, 436, 404, 498, 438, '#6e5330', 3); line(c, 498, 404, 436, 438, '#6e5330', 3);
if (!changed('cat')) cat(c, 467, 392);
// hand cart (right foreground)
box(c, 502, 398, 84, 12, '#8a6a3e', 3);
box(c, 508, 372, 34, 28, '#c99a5e', 3);
box(c, 544, 378, 30, 22, '#a87c4a', 3);
ring(c, 540, 432, 21, '#2c2c38', 6);
if (!changed('wheel')) {
for (let i = 0; i < 4; i++) {
const a = i * Math.PI / 4;
line(c, 540 - Math.cos(a) * 18, 432 - Math.sin(a) * 18, 540 + Math.cos(a) * 18, 432 + Math.sin(a) * 18, '#c9a86a', 3);
}
}
disc(c, 540, 432, 5, '#c9a86a');
// sacks + pots foreground left
c.fillStyle = '#b8a888';
c.beginPath(); c.ellipse(66, 452, 34, 26, 0, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(126, 460, 28, 21, 0, 0, Math.PI * 2); c.fill();
disc(c, 250, 456, 17, '#b84a39'); box(c, 236, 432, 28, 10, '#8a3628', 3);
pineapplePlant(c, 250, 430);
}
function lantern(c, x, y, col) {
line(c, x, y - 16, x, y - 8, '#14142a', 2);
disc(c, x, y + 4, 17, 'rgba(255,200,110,0.22)');
c.fillStyle = col;
c.beginPath(); c.ellipse(x, y + 4, 11, 14, 0, 0, Math.PI * 2); c.fill();
line(c, x, y - 9, x, y + 17, 'rgba(0,0,0,0.18)', 2);
box(c, x - 5, y - 12, 10, 5, '#f2c14e');
line(c, x, y + 18, x, y + 28, '#f2c14e', 2.5);
}
function stall(c, x, y, w, stripe, base) {
box(c, x + 8, y + 58, 8, 150, '#5a3d24');
box(c, x + w - 16, y + 58, 8, 150, '#5a3d24');
box(c, x, y + 128, w, 16, '#7a5230', 3);
box(c, x + 6, y + 144, w - 12, 58, '#4e3a5e');
for (let i = 0; i < 8; i++) {
const seg = (w + 16) / 8;
const sx = x - 8 + i * seg;
c.fillStyle = i % 2 ? base : stripe;
c.beginPath();
c.moveTo(sx + 8, y); c.lineTo(sx + seg + 8, y);
c.lineTo(sx + seg, y + 38); c.lineTo(sx, y + 38); c.closePath(); c.fill();
disc(c, sx + seg / 2, y + 39, seg / 2 - 1, i % 2 ? base : stripe);
}
box(c, x - 4, y - 6, w + 8, 8, '#5a3d24', 4);
}
function jar(c, x, y, col) {
box(c, x, y, 24, 34, '#e8dcc0', 6);
box(c, x + 3, y + 12, 18, 19, col, 4);
box(c, x + 2, y - 6, 20, 8, '#8a6a3e', 3);
}
function cat(c, x, y) {
c.fillStyle = '#3a3a4a';
c.beginPath(); c.ellipse(x, y + 6, 22, 13, 0, 0, Math.PI * 2); c.fill();
disc(c, x - 20, y - 4, 11, '#3a3a4a');
tri(c, x - 29, y - 10, x - 24, y - 22, x - 18, y - 12, '#3a3a4a');
tri(c, x - 16, y - 12, x - 10, y - 22, x - 8, y - 9, '#3a3a4a');
disc(c, x - 23, y - 5, 2.2, '#ffd970'); disc(c, x - 15, y - 5, 2.2, '#ffd970');
c.strokeStyle = '#3a3a4a'; c.lineWidth = 6; c.lineCap = 'round';
c.beginPath(); c.moveTo(x + 20, y + 8); c.quadraticCurveTo(x + 38, y + 2, x + 34, y - 16); c.stroke();
}
function pineapplePlant(c, x, y) {
for (let i = -2; i <= 2; i++) {
c.strokeStyle = '#2e8a5f'; c.lineWidth = 4; c.lineCap = 'round';
c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + i * 9, y - 22, x + i * 15, y - 34 + Math.abs(i) * 5); c.stroke();
}
}
