// paint-library.js — the Midnight Library scene (level 5).
import { box, disc, line, ring, seeded, stars, text, tri, windowPane } from './paint-kit.js';

export const LIBRARY_DIFFS = [
{ id: 'clock', x: 300, y: 84, r: 34, label: 'The clock tells another time' },
{ id: 'globe', x: 492, y: 330, r: 38, label: 'A continent drifted on the globe' },
{ id: 'cat', x: 150, y: 428, r: 36, label: 'The library cat is gone' },
{ id: 'lamp', x: 402, y: 300, r: 32, label: 'The reading lamp changed colour' },
{ id: 'book', x: 288, y: 168, r: 34, label: 'A book changed colour' },
{ id: 'plant', x: 540, y: 150, r: 34, label: 'The hanging plant lost a leaf' },
{ id: 'teapot', x: 300, y: 404, r: 32, label: 'The teapot lost its steam' },
{ id: 'star', x: 112, y: 84, r: 30, label: 'A star outside the window vanished' },
{ id: 'rug', x: 300, y: 462, r: 38, label: 'The rug pattern changed' },
{ id: 'candle', x: 452, y: 214, r: 28, label: 'A candle went out' },
{ id: 'ladder', x: 196, y: 260, r: 40, label: 'The ladder lost a rung' },
];
export function paintLibrary(c, variant) {
const changed = (id) => variant === 1 && LIBRARY_DIFFS.some((d) => d.id === id);
// wall + panelling
box(c, 0, 0, 600, 500, '#4a3049');
box(c, 0, 0, 600, 420, '#5d3d56');
for (let x = 0; x < 600; x += 75) line(c, x, 0, x, 420, 'rgba(0,0,0,0.16)', 3);
box(c, 0, 414, 600, 10, '#3a2438');
// floor boards
box(c, 0, 424, 600, 76, '#7a5230');
for (let x = -40; x < 640; x += 52) line(c, x, 424, x - 26, 500, 'rgba(0,0,0,0.25)', 3);
line(c, 0, 452, 600, 452, 'rgba(0,0,0,0.18)', 2);
line(c, 0, 478, 600, 478, 'rgba(0,0,0,0.18)', 2);
// rug
c.fillStyle = '#8a2e44';
c.beginPath(); c.ellipse(300, 462, 190, 34, 0, 0, Math.PI * 2); c.fill();
c.strokeStyle = '#f2c14e'; c.lineWidth = 3;
c.beginPath(); c.ellipse(300, 462, 168, 26, 0, 0, Math.PI * 2); c.stroke();
for (let i = -3; i <= 3; i++) {
const x = 300 + i * 44;
c.fillStyle = changed('rug') && i === 0 ? '#5aa9e6' : '#f2c14e';
c.beginPath();
c.moveTo(x, 448); c.lineTo(x + 11, 462); c.lineTo(x, 476); c.lineTo(x - 11, 462);
c.closePath(); c.fill();
}
// tall arched window (left) with night sky
c.fillStyle = '#1d2a52';
c.beginPath();
c.moveTo(52, 300); c.lineTo(52, 110); c.quadraticCurveTo(112, 30, 172, 110);
c.lineTo(172, 300); c.closePath(); c.fill();
c.save();
c.beginPath();
c.moveTo(52, 300); c.lineTo(52, 110); c.quadraticCurveTo(112, 30, 172, 110);
c.lineTo(172, 300); c.closePath(); c.clip();
stars(c, 64, 40, 280);
disc(c, 138, 92, 17, '#f6ead2');
disc(c, 148, 86, 14, '#1d2a52');
if (!changed('star')) {
star4(c, 112, 84, 11, '#fff3b0');
}
star4(c, 78, 150, 8, '#fff3b0');
star4(c, 150, 190, 7, '#fff3b0');
c.restore();
c.strokeStyle = '#3a2438'; c.lineWidth = 7;
c.beginPath();
c.moveTo(52, 300); c.lineTo(52, 110); c.quadraticCurveTo(112, 30, 172, 110);
c.lineTo(172, 300); c.stroke();
line(c, 112, 58, 112, 300, '#3a2438', 5);
line(c, 52, 196, 172, 196, '#3a2438', 5);
box(c, 42, 300, 140, 12, '#3a2438', 3);
// bookshelves (centre + right)
shelf(c, 212, 128, 176, 286, changed('book'));
shelf(c, 404, 128, 86, 286, false);
// rolling ladder leaning on the centre shelf
c.strokeStyle = '#a87c4a'; c.lineWidth = 7; c.lineCap = 'round';
line(c, 178, 414, 216, 150, '#a87c4a', 7);
line(c, 210, 414, 244, 150, '#a87c4a', 7);
for (let i = 0; i < 7; i++) {
if (changed('ladder') && i === 3) continue;
const t = i / 6;
line(c, 182 + t * 36, 392 - t * 226, 214 + t * 32, 392 - t * 226, '#c99a5e', 5);
}
// wall clock
disc(c, 300, 84, 34, '#f6ead2');
ring(c, 300, 84, 34, '#3a2438', 6);
for (let i = 0; i < 12; i++) {
const a = i * Math.PI / 6;
line(c, 300 + Math.cos(a) * 26, 84 + Math.sin(a) * 26, 300 + Math.cos(a) * 30, 84 + Math.sin(a) * 30, '#3a2438', 2.5);
}
line(c, 300, 84, 300, 62, '#3a2438', 4);
line(c, 300, 84, changed('clock') ? 284 : 318, changed('clock') ? 96 : 92, '#b84a39', 4);
disc(c, 300, 84, 4, '#3a2438');
// hanging plant (top right)
line(c, 540, 0, 540, 92, '#3a2438', 3);
tri(c, 516, 92, 564, 92, 552, 126, '#c96f4a');
tri(c, 516, 92, 528, 126, 552, 126, '#b85f3a');
for (let i = 0; i < 7; i++) {
if (changed('plant') && i === 5) continue;
const a = Math.PI * (0.1 + i * 0.13);
c.strokeStyle = '#3f9e63'; c.lineWidth = 4.5; c.lineCap = 'round';
c.beginPath();
c.moveTo(540, 94);
c.quadraticCurveTo(540 + Math.cos(a) * 34, 94 - Math.sin(a) * 30,
540 + Math.cos(a) * 48, 94 - Math.sin(a) * 22 + 26);
c.stroke();
disc(c, 540 + Math.cos(a) * 48, 94 - Math.sin(a) * 22 + 26, 6, '#57b877');
}
// candles on the right shelf top
for (const x of [432, 452, 472]) {
box(c, x - 5, 196, 10, 26, '#f6ead2', 3);
if (!(changed('candle') && x === 452)) {
disc(c, x, 188, 11, 'rgba(255,190,90,0.35)');
c.fillStyle = '#ffb36b';
c.beginPath(); c.ellipse(x, 188, 4.5, 8, 0, 0, Math.PI * 2); c.fill();
}
}
// reading table with lamp + teapot + open book
box(c, 252, 420, 150, 12, '#5a3d24', 3);
box(c, 264, 432, 10, 44, '#4a3220');
box(c, 380, 432, 10, 44, '#4a3220');
// lamp
line(c, 402, 420, 402, 352, '#2c2c38', 6);
disc(c, 402, 420, 16, '#2c2c38');
const shade = changed('lamp') ? '#2a9d8f' : '#e63946';
tri(c, 376, 352, 428, 352, 414, 314, shade);
tri(c, 376, 352, 390, 314, 414, 314, 'rgba(255,255,255,0.18)');
disc(c, 402, 356, 26, 'rgba(255,205,110,0.30)');
// teapot
c.fillStyle = '#4361a8';
c.beginPath(); c.ellipse(300, 404, 24, 17, 0, 0, Math.PI * 2); c.fill();
tri(c, 278, 398, 262, 386, 276, 410, '#4361a8');
c.strokeStyle = '#4361a8'; c.lineWidth = 6;
c.beginPath(); c.arc(326, 402, 11, -1.1, 1.1); c.stroke();
disc(c, 300, 386, 6, '#2e4a7e');
if (!changed('teapot')) {
c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3.5; c.lineCap = 'round';
for (const dx of [-8, 4]) {
c.beginPath();
c.moveTo(300 + dx, 376);
c.quadraticCurveTo(294 + dx, 362, 302 + dx, 350);
c.quadraticCurveTo(308 + dx, 340, 302 + dx, 332);
c.stroke();
}
}
// open book on the table
c.fillStyle = '#f6ead2';
c.beginPath();
c.moveTo(336, 404); c.quadraticCurveTo(352, 396, 368, 404);
c.lineTo(368, 420); c.quadraticCurveTo(352, 413, 336, 420); c.closePath(); c.fill();
c.beginPath();
c.moveTo(336, 404); c.quadraticCurveTo(320, 396, 304, 404);
c.lineTo(304, 420); c.quadraticCurveTo(320, 413, 336, 420); c.closePath(); c.fill();
line(c, 336, 404, 336, 420, '#c9b896', 2);
// globe on a stand
line(c, 492, 414, 492, 382, '#5a3d24', 7);
box(c, 466, 414, 52, 9, '#5a3d24', 4);
disc(c, 492, 330, 42, '#5aa9e6');
c.save();
c.beginPath(); c.arc(492, 330, 42, 0, Math.PI * 2); c.clip();
c.fillStyle = '#57b877';
blob(c, changed('globe') ? 478 : 466, 312, 22);
blob(c, 512, 348, 18);
blob(c, 500, 306, 12);
c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2;
for (const dx of [-26, 0, 26]) {
c.beginPath(); c.ellipse(492, 330, Math.abs(dx) + 6, 42, 0, 0, Math.PI * 2); c.stroke();
}
line(c, 450, 330, 534, 330, 'rgba(255,255,255,0.45)', 2);
c.restore();
ring(c, 492, 330, 42, '#3a5a7e', 3);
// armchair + sleeping cat
box(c, 96, 396, 104, 66, '#7a2e4e', 16);
box(c, 84, 420, 28, 52, '#8a3a5c', 12);
box(c, 184, 420, 28, 52, '#8a3a5c', 12);
box(c, 108, 436, 80, 26, '#9a4668', 10);
if (!changed('cat')) {
c.fillStyle = '#e8a35c';
c.beginPath(); c.ellipse(148, 432, 30, 15, 0, 0, Math.PI * 2); c.fill();
disc(c, 122, 424, 13, '#e8a35c');
tri(c, 112, 416, 114, 402, 122, 412, '#e8a35c');
tri(c, 126, 412, 132, 400, 134, 414, '#e8a35c');
c.strokeStyle = '#8a5a28'; c.lineWidth = 2.4;
c.beginPath(); c.arc(118, 424, 4, 0.2, Math.PI - 0.4); c.stroke();
c.strokeStyle = '#e8a35c'; c.lineWidth = 7; c.lineCap = 'round';
c.beginPath(); c.moveTo(176, 436); c.quadraticCurveTo(196, 430, 192, 414); c.stroke();
text(c, 'z', 106, 398, 17, '#cdbde8');
text(c, 'z', 94, 380, 13, '#cdbde8');
}
// stacked books on the floor
box(c, 540, 446, 44, 12, '#4361a8', 2);
box(c, 546, 434, 36, 12, '#b84a39', 2);
box(c, 552, 422, 28, 12, '#2a7f76', 2);
}
function shelf(c, x, y, w, h, swapBook) {
box(c, x, y, w, h, '#3a2438', 4);
const rows = 4;
const cols = ['#b84a39', '#4361a8', '#2a7f76', '#f2a541', '#7a2e4e', '#57b877', '#b565d8', '#e0aa6e'];
for (let r = 0; r < rows; r++) {
const sy = y + 10 + r * (h / rows);
box(c, x + 6, sy + h / rows - 16, w - 12, 7, '#5a3d24');
const rnd = seeded(100 + r * 17 + x);
let bx = x + 12;
while (bx < x + w - 26) {
const bw = 11 + rnd() * 9;
const bh = h / rows - 26 - rnd() * 8;
let col = cols[Math.floor(rnd() * cols.length)];
if (swapBook && r === 0 && bx > x + 60 && bx < x + 90) col = '#f6ead2';
box(c, bx, sy + h / rows - 16 - bh, bw, bh, col, 2);
line(c, bx + 2, sy + h / rows - 16 - bh + 8, bx + bw - 2, sy + h / rows - 16 - bh + 8, 'rgba(255,255,255,0.55)', 2);
bx += bw + 2.5;
if (rnd() > 0.86) bx += 12;
}
}
}
function blob(c, x, y, r) {
c.beginPath();
c.ellipse(x, y, r, r * 0.72, 0.4, 0, Math.PI * 2);
c.fill();
c.beginPath();
c.ellipse(x + r * 0.6, y + r * 0.4, r * 0.55, r * 0.4, -0.3, 0, Math.PI * 2);
c.fill();
}
function star4(c, x, y, r, fill) {
c.fillStyle = fill;
c.beginPath();
c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y);
c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y);
c.quadraticCurveTo(x, y, x, y - r);
c.fill();
}
