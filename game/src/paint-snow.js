// paint-snow.js — the Snowbell Village scene (level 4).
import { box, disc, lampPost, line, pine, ring, seeded, sky, stars, tri, windowPane } from './paint-kit.js';

export const SNOW_DIFFS = [
{ id: 'scarf', x: 452, y: 356, r: 32, label: 'The snowman swapped his scarf' },
{ id: 'buttons', x: 452, y: 398, r: 28, label: 'The snowman lost a button' },
{ id: 'ornament', x: 96, y: 300, r: 34, label: 'A tree ornament changed colour' },
{ id: 'smoke', x: 238, y: 128, r: 34, label: 'The chimney smoke vanished' },
{ id: 'sled', x: 150, y: 442, r: 38, label: 'The sled changed colour' },
{ id: 'window', x: 330, y: 262, r: 28, label: 'A window went dark' },
{ id: 'fox', x: 540, y: 452, r: 34, label: 'The fox slipped away' },
{ id: 'star', x: 96, y: 196, r: 30, label: 'The tree-top star is gone' },
{ id: 'icicle', x: 300, y: 196, r: 34, label: 'An icicle melted away' },
{ id: 'wreath', x: 402, y: 316, r: 30, label: 'The door wreath lost its bow' },
];
export function paintSnow(c, variant) {
const changed = (id) => variant === 1 && SNOW_DIFFS.some((d) => d.id === id);
sky(c, '#2c3a6e', '#8fb6d9');
stars(c, 77, 60, 200);
disc(c, 540, 58, 26, '#f6ead2');
disc(c, 528, 50, 22, '#33437a');
// hills
c.fillStyle = '#cfe4f4';
c.beginPath(); c.ellipse(90, 360, 260, 120, 0, Math.PI, 0); c.fill();
c.beginPath(); c.ellipse(520, 370, 280, 130, 0, Math.PI, 0); c.fill();
pine(c, 36, 300, 0.9, '#26503f', '#eaf4fb');
pine(c, 566, 292, 1.0, '#26503f', '#eaf4fb');
pine(c, 512, 322, 0.7, '#2e5f4a', '#eaf4fb');
// big decorated pine (left)
pine(c, 96, 396, 1.9, '#2e6b4f', '#eaf4fb');
const ornCols = ['#e63946', '#f2c14e', '#5aa9e6', '#ff8fa3', '#7fe0c3', '#e63946', '#f2c14e', '#5aa9e6'];
const ornPos = [[96, 300], [72, 330], [122, 332], [60, 366], [96, 362], [134, 368], [80, 392], [116, 394]];
ornPos.forEach(([x, y], i) => {
disc(c, x, y, 7, changed('ornament') && i === 0 ? '#b565d8' : ornCols[i]);
disc(c, x - 2, y - 2, 2.2, 'rgba(255,255,255,0.8)');
});
if (!changed('star')) star(c, 96, 196, 17, '#ffd970');
// cottages
cottage(c, 196, 220, 150, 118, '#8a5a4a', changed('window'), changed('icicle'));
cottage(c, 372, 246, 128, 96, '#6e5a7e', false, false);
// chimney smoke (first cottage)
if (!changed('smoke')) {
disc(c, 232, 168, 10, 'rgba(255,255,255,0.85)');
disc(c, 244, 150, 13, 'rgba(255,255,255,0.7)');
disc(c, 260, 130, 16, 'rgba(255,255,255,0.5)');
}
// wreath on second cottage door
ring(c, 402, 316, 14, '#2e7a4f', 7);
disc(c, 392, 306, 3.4, '#e63946'); disc(c, 412, 308, 3.4, '#e63946'); disc(c, 402, 328, 3.4, '#e63946');
if (!changed('wreath')) {
tri(c, 402, 334, 388, 324, 388, 342, '#e63946');
tri(c, 402, 334, 416, 324, 416, 342, '#e63946');
disc(c, 402, 334, 4.5, '#b82a36');
}
// snowy ground + path
box(c, 0, 368, 600, 132, '#eef6fc');
box(c, 0, 368, 600, 14, '#ffffff');
c.fillStyle = '#dcebf7';
c.beginPath();
c.moveTo(268, 500); c.quadraticCurveTo(300, 430, 318, 372);
c.lineTo(372, 372); c.quadraticCurveTo(380, 440, 420, 500); c.closePath(); c.fill();
const rnd = seeded(55);
for (let i = 0; i < 40; i++) disc(c, rnd() * 600, 380 + rnd() * 116, 1.8 + rnd() * 2, '#ffffff');
// footprints
c.fillStyle = 'rgba(140,175,210,0.65)';
for (let i = 0; i < 6; i++) {
c.beginPath(); c.ellipse(322 + (i % 2) * 16 + i * 4, 396 + i * 16, 5, 8, 0.25, 0, Math.PI * 2); c.fill();
}
lampPost(c, 186, 430, 78);
lampPost(c, 356, 444, 70);
// snowman
disc(c, 452, 424, 34, '#ffffff');
disc(c, 452, 372, 25, '#ffffff');
disc(c, 452, 334, 18, '#ffffff');
c.strokeStyle = 'rgba(150,185,220,0.8)'; c.lineWidth = 2;
c.beginPath(); c.arc(452, 424, 34, 0.15, Math.PI - 0.4); c.stroke();
disc(c, 445, 330, 2.8, '#2c2c38'); disc(c, 459, 330, 2.8, '#2c2c38');
tri(c, 452, 336, 452, 342, 472, 340, '#f28c28');
c.strokeStyle = '#2c2c38'; c.lineWidth = 2.2;
c.beginPath(); c.arc(452, 340, 9, 0.25, Math.PI - 0.7); c.stroke();
// scarf
const scarf = changed('scarf') ? '#2a9d8f' : '#e63946';
box(c, 430, 348, 44, 13, scarf, 6);
box(c, 462, 356, 13, 34, scarf, 5);
line(c, 462, 384, 475, 384, 'rgba(255,255,255,0.7)', 3);
// buttons
disc(c, 452, 382, 4, '#2c2c38');
if (!changed('buttons')) disc(c, 452, 400, 4, '#2c2c38');
disc(c, 452, 418, 4, '#2c2c38');
// twig arms
line(c, 430, 372, 396, 348, '#6e4a2e', 4);
line(c, 404, 354, 396, 338, '#6e4a2e', 3);
line(c, 474, 372, 506, 350, '#6e4a2e', 4);
line(c, 498, 356, 508, 340, '#6e4a2e', 3);
// sled with gifts
const sledCol = changed('sled') ? '#4361a8' : '#c0392b';
box(c, 104, 446, 96, 10, sledCol, 4);
for (let x = 112; x < 196; x += 16) box(c, x, 432, 8, 16, '#8a6a3e');
c.strokeStyle = sledCol; c.lineWidth = 5; c.lineCap = 'round';
c.beginPath(); c.moveTo(98, 468); c.lineTo(204, 468); c.quadraticCurveTo(224, 468, 220, 450); c.stroke();
line(c, 116, 456, 112, 468, '#6e4a2e', 4); line(c, 188, 456, 190, 468, '#6e4a2e', 4);
gift(c, 126, 404, 30, '#2a9d8f', '#ffd970');
gift(c, 162, 412, 24, '#b565d8', '#ffffff');
// fox
if (!changed('fox')) fox(c, 540, 452);
// falling snow (deterministic, same in both panels)
const snow = seeded(88);
for (let i = 0; i < 110; i++) {
disc(c, snow() * 600, snow() * 500, 1.4 + snow() * 2.4, 'rgba(255,255,255,0.9)');
}
}
function cottage(c, x, y, w, h, wall, darkWindow, noIcicle) {
box(c, x, y, w, h, wall, 4);
for (let i = 1; i < 5; i++) line(c, x, y + i * h / 5, x + w, y + i * h / 5, 'rgba(0,0,0,0.14)', 2);
tri(c, x - 14, y + 6, x + w + 14, y + 6, x + w / 2, y - 52, '#5a3d5e');
tri(c, x - 14, y + 6, x + w + 14, y + 6, x + w / 2, y - 52, 'rgba(255,255,255,0.0)');
c.fillStyle = '#ffffff';
c.beginPath();
c.moveTo(x - 14, y + 6); c.lineTo(x + w / 2, y - 52); c.lineTo(x + w / 2 + 26, y - 26);
c.lineTo(x + 30, y - 8); c.closePath(); c.fill();
box(c, x + 22, y - 44, 18, 34, '#7a4a3e');
box(c, x + 19, y - 50, 24, 9, '#ffffff', 4);
windowPane(c, x + 20, y + 26, 26, 32, !darkWindow);
windowPane(c, x + w - 46, y + 26, 26, 32, true);
box(c, x + w / 2 - 16, y + h - 56, 32, 56, '#4a3421', 12);
disc(c, x + w / 2 + 9, y + h - 28, 3, '#ffd970');
// icicles under the eaves
for (let i = 0; i < 7; i++) {
if (noIcicle && i === 3) continue;
const ix = x + 8 + i * (w - 16) / 6;
tri(c, ix - 4, y + 6, ix + 4, y + 6, ix, y + 26 + (i % 3) * 7, 'rgba(210,238,252,0.95)');
}
}
function star(c, x, y, r, fill) {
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
function gift(c, x, y, s, col, ribbon) {
box(c, x, y, s, s * 0.86, col, 3);
box(c, x + s / 2 - 3, y, 6, s * 0.86, ribbon);
box(c, x - 2, y - 6, s + 4, 9, col, 3);
ring(c, x + s / 2 - 7, y - 11, 6, ribbon, 3);
ring(c, x + s / 2 + 7, y - 11, 6, ribbon, 3);
}
function fox(c, x, y) {
c.fillStyle = '#e07b39';
c.beginPath(); c.ellipse(x, y, 30, 17, 0, 0, Math.PI * 2); c.fill();
disc(c, x - 30, y - 12, 14, '#e07b39');
tri(c, x - 42, y - 20, x - 38, y - 36, x - 30, y - 22, '#e07b39');
tri(c, x - 28, y - 24, x - 20, y - 38, x - 16, y - 20, '#e07b39');
tri(c, x - 44, y - 6, x - 30, y - 16, x - 26, y - 2, '#f6ead2');
disc(c, x - 35, y - 14, 2.6, '#2c2c38');
disc(c, x - 44, y - 6, 3, '#2c2c38');
// big tail with white tip
c.fillStyle = '#e07b39';
c.beginPath(); c.ellipse(x + 38, y - 4, 24, 12, -0.5, 0, Math.PI * 2); c.fill();
c.fillStyle = '#ffffff';
c.beginPath(); c.ellipse(x + 54, y - 13, 11, 7, -0.5, 0, Math.PI * 2); c.fill();
for (const dx of [-18, -6, 14, 24]) box(c, x + dx, y + 10, 7, 16, '#c25e28', 3);
}
