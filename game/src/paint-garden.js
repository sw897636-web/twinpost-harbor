// paint-garden.js — the Glasshouse Garden scene (level 3).
import { box, cloud, disc, gull, line, pine, ring, seeded, sky, tri, windowPane } from './paint-kit.js';

export const GARDEN_DIFFS = [
{ id: 'butterfly', x: 452, y: 128, r: 30, label: 'The butterfly changed colour' },
{ id: 'can', x: 96, y: 418, r: 34, label: 'The watering can changed colour' },
{ id: 'sunflower', x: 540, y: 262, r: 36, label: 'A sunflower lost its petals' },
{ id: 'birdhouse', x: 150, y: 196, r: 32, label: 'The birdhouse roof changed' },
{ id: 'mushroom', x: 330, y: 448, r: 30, label: 'The mushroom lost its spots' },
{ id: 'pot', x: 238, y: 404, r: 32, label: 'A flower pot is missing' },
{ id: 'snail', x: 428, y: 458, r: 30, label: 'The snail crawled away' },
{ id: 'pane', x: 352, y: 150, r: 34, label: 'A glass pane caught the light' },
{ id: 'tulip', x: 60, y: 330, r: 30, label: 'A tulip changed colour' },
];
export function paintGarden(c, variant) {
const changed = (id) => variant === 1 && GARDEN_DIFFS.some((d) => d.id === id);
sky(c, '#8fd8f2', '#eaf7d8');
disc(c, 64, 62, 30, '#fff3b0');
disc(c, 64, 62, 40, 'rgba(255,243,176,0.35)');
cloud(c, 220, 54, 0.85, '#ffffff');
cloud(c, 486, 70, 0.7, '#ffffff');
gull(c, 330, 84, 0.8, '#4a7a8a');
// glasshouse dome (centre-right)
c.fillStyle = 'rgba(190,235,245,0.55)';
c.beginPath(); c.arc(370, 330, 168, Math.PI, 0); c.closePath(); c.fill();
c.strokeStyle = '#3e7a6e'; c.lineWidth = 5;
c.beginPath(); c.arc(370, 330, 168, Math.PI, 0); c.stroke();
for (const a of [0.25, 0.5, 0.75]) {
c.strokeStyle = 'rgba(62,122,110,0.65)'; c.lineWidth = 3;
c.beginPath(); c.arc(370, 330, 168 * a + 40, Math.PI, 0); c.stroke();
}
for (let i = 0; i <= 6; i++) {
const a = Math.PI + i * Math.PI / 6;
line(c, 370, 330, 370 + Math.cos(a) * 168, 330 + Math.sin(a) * 168, 'rgba(62,122,110,0.55)', 3);
}
if (changed('pane')) {
c.fillStyle = 'rgba(255,255,255,0.42)';
c.beginPath();
c.moveTo(322, 196); c.lineTo(368, 168); c.lineTo(392, 214); c.lineTo(346, 238);
c.closePath(); c.fill();
}
disc(c, 370, 156, 9, '#f2c14e');
line(c, 370, 165, 370, 178, '#3e7a6e', 4);
// plants inside the glasshouse
palm(c, 300, 330, 1.05);
palm(c, 448, 330, 0.85);
bush(c, 370, 322, 1.15, '#3f9e63');
// lawn
box(c, 0, 330, 600, 170, '#69b96a');
box(c, 0, 330, 600, 20, '#7cc47c');
const rnd = seeded(23);
c.strokeStyle = 'rgba(30,110,55,0.5)'; c.lineWidth = 2;
for (let i = 0; i < 90; i++) {
const x = rnd() * 600, y = 348 + rnd() * 146;
line(c, x, y, x + 3, y - 8, 'rgba(30,110,55,0.5)', 2);
}
// winding path
c.fillStyle = '#e8d5a8';
c.beginPath();
c.moveTo(330, 500); c.quadraticCurveTo(350, 420, 362, 348);
c.lineTo(398, 348); c.quadraticCurveTo(402, 430, 440, 500); c.closePath(); c.fill();
for (let i = 0; i < 5; i++) {
c.fillStyle = '#d9c28e';
c.beginPath(); c.ellipse(368 + i * 9, 372 + i * 28, 17, 8, 0.2, 0, Math.PI * 2); c.fill();
}
// fence (left)
for (let x = 8; x < 196; x += 26) {
box(c, x, 288, 13, 62, '#f6f1e4', 2);
tri(c, x, 290, x + 13, 290, x + 6.5, 276, '#f6f1e4');
}
box(c, 4, 306, 196, 8, '#e8dfc8');
box(c, 4, 330, 196, 8, '#e8dfc8');
// birdhouse on a post
box(c, 146, 214, 8, 96, '#8a6a3e');
box(c, 126, 176, 48, 42, '#f2a541', 4);
tri(c, 118, 178, 182, 178, 150, 148, changed('birdhouse') ? '#4361a8' : '#b84a39');
disc(c, 150, 194, 9, '#4a3421');
line(c, 140, 210, 160, 210, '#8a6a3e', 4);
disc(c, 150, 186, 5, '#5aa9e6');
// tulip bed (left foreground)
box(c, 18, 356, 150, 34, '#6e4a2e', 8);
const tulipCols = ['#e63946', '#f2c14e', '#ff8fa3', '#b565d8', '#e63946', '#f28c28'];
for (let i = 0; i < 6; i++) {
const x = 36 + i * 24;
tulip(c, x, 356, changed('tulip') && i === 1 ? '#5aa9e6' : tulipCols[i]);
}
// sunflowers (right)
sunflower(c, 540, 330, 1.15, changed('sunflower'));
sunflower(c, 578, 344, 0.9, false);
sunflower(c, 502, 352, 0.8, false);
// flower pots row
pot(c, 196, 420, '#e63946');
if (!changed('pot')) pot(c, 238, 420, '#f2c14e');
pot(c, 280, 420, '#ff8fa3');
// watering can
const canCol = changed('can') ? '#b565d8' : '#2a9d8f';
box(c, 72, 402, 52, 38, canCol, 8);
tri(c, 72, 414, 72, 434, 38, 398, canCol);
disc(c, 36, 396, 9, canCol);
c.strokeStyle = canCol; c.lineWidth = 6;
c.beginPath(); c.arc(98, 402, 22, Math.PI, 0); c.stroke();
line(c, 124, 410, 142, 396, canCol, 7);
// mushroom + snail
box(c, 322, 446, 16, 26, '#f6ead2', 6);
c.fillStyle = '#e63946';
c.beginPath(); c.arc(330, 448, 26, Math.PI, 0); c.closePath(); c.fill();
if (!changed('mushroom')) {
disc(c, 316, 436, 5, '#ffffff'); disc(c, 334, 428, 6, '#ffffff'); disc(c, 346, 440, 4, '#ffffff');
}
if (!changed('snail')) {
disc(c, 428, 458, 16, '#f2a541');
ring(c, 428, 458, 10, '#b86a28', 3);
ring(c, 428, 458, 4.5, '#b86a28', 2.5);
c.fillStyle = '#a8d8a8';
c.beginPath(); c.ellipse(448, 468, 20, 8, 0, 0, Math.PI * 2); c.fill();
line(c, 462, 462, 470, 446, '#7ab87a', 3);
line(c, 456, 462, 458, 444, '#7ab87a', 3);
disc(c, 471, 444, 3.5, '#3a5a3a'); disc(c, 459, 442, 3.5, '#3a5a3a');
}
// butterfly
butterfly(c, 452, 128, changed('butterfly') ? '#5aa9e6' : '#ff8fa3');
butterfly(c, 108, 120, '#b565d8', 0.75);
// bee + small flowers scattered
disc(c, 262, 150, 8, '#f2c14e');
line(c, 258, 143, 258, 157, '#3a3a2a', 3); line(c, 265, 143, 265, 157, '#3a3a2a', 3);
c.fillStyle = 'rgba(255,255,255,0.8)';
c.beginPath(); c.ellipse(262, 138, 9, 5, -0.4, 0, Math.PI * 2); c.fill();
const rnd2 = seeded(31);
for (let i = 0; i < 26; i++) {
const x = 12 + rnd2() * 576, y = 400 + rnd2() * 92;
if (x > 320 && x < 450) continue;
disc(c, x, y, 3.4, ['#ffffff', '#ffd970', '#ff8fa3'][i % 3]);
}
pine(c, 578, 300, 0.8, '#2e7a52');
}
function palm(c, x, y, s) {
c.strokeStyle = '#8a6a3e'; c.lineWidth = 8 * s; c.lineCap = 'round';
c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8 * s, y - 60 * s, x + 4 * s, y - 104 * s); c.stroke();
for (let i = 0; i < 7; i++) {
const a = Math.PI * (0.08 + i * 0.14);
c.strokeStyle = '#2e9e63'; c.lineWidth = 5 * s;
c.beginPath();
c.moveTo(x + 4 * s, y - 104 * s);
c.quadraticCurveTo(x + 4 * s + Math.cos(a) * 44 * s, y - 104 * s - Math.sin(a) * 34 * s - 12 * s,
x + 4 * s + Math.cos(a) * 66 * s, y - 104 * s - Math.sin(a) * 30 * s + 18 * s);
c.stroke();
}
}
function bush(c, x, y, s, col) {
for (const [dx, dy, r] of [[-34, 0, 26], [0, -14, 32], [34, 0, 26], [-16, -26, 24], [18, -24, 24]]) {
disc(c, x + dx * s, y + dy * s, r * s, col);
}
for (const [dx, dy] of [[-30, -18], [6, -34], [34, -14], [-6, -8], [22, -30]]) {
disc(c, x + dx * s, y + dy * s, 4.5 * s, '#ff8fa3');
}
}
function tulip(c, x, y, col) {
line(c, x, y, x, y - 34, '#2e8a4f', 4);
c.fillStyle = '#3fae63';
c.beginPath(); c.ellipse(x - 9, y - 14, 11, 5, -0.6, 0, Math.PI * 2); c.fill();
c.fillStyle = col;
c.beginPath();
c.moveTo(x - 10, y - 58); c.lineTo(x - 4, y - 46); c.lineTo(x, y - 60);
c.lineTo(x + 4, y - 46); c.lineTo(x + 10, y - 58);
c.quadraticCurveTo(x + 11, y - 32, x, y - 30);
c.quadraticCurveTo(x - 11, y - 32, x - 10, y - 58);
c.closePath(); c.fill();
}
function sunflower(c, x, y, s, bare) {
line(c, x, y, x, y - 78 * s, '#2e8a4f', 6 * s);
c.fillStyle = '#3fae63';
c.beginPath(); c.ellipse(x - 16 * s, y - 40 * s, 17 * s, 7 * s, -0.55, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(x + 16 * s, y - 58 * s, 17 * s, 7 * s, 0.55, 0, Math.PI * 2); c.fill();
const cy = y - 92 * s;
if (!bare) {
for (let i = 0; i < 12; i++) {
const a = i * Math.PI / 6;
c.fillStyle = '#f7b731';
c.beginPath();
c.ellipse(x + Math.cos(a) * 24 * s, cy + Math.sin(a) * 24 * s, 14 * s, 6.5 * s, a, 0, Math.PI * 2);
c.fill();
}
}
disc(c, x, cy, 17 * s, '#6e4a2e');
const rnd = seeded(5);
for (let i = 0; i < 14; i++) disc(c, x + (rnd() - 0.5) * 24 * s, cy + (rnd() - 0.5) * 24 * s, 2 * s, '#8a6238');
}
function pot(c, x, y, flower) {
tri(c, x - 17, y, x + 17, y, x + 12, y + 30, '#c96f4a');
tri(c, x - 17, y, x - 12, y + 30, x + 12, y + 30, '#b85f3a');
box(c, x - 19, y - 7, 38, 10, '#d97f57', 3);
bush(c, x, y - 12, 0.52, '#3f9e63');
disc(c, x - 10, y - 26, 5, flower); disc(c, x + 9, y - 32, 5, flower); disc(c, x + 1, y - 18, 5, flower);
}
function butterfly(c, x, y, col, s = 1) {
c.fillStyle = col;
for (const m of [-1, 1]) {
c.beginPath(); c.ellipse(x + m * 15 * s, y - 8 * s, 16 * s, 10 * s, m * -0.5, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(x + m * 12 * s, y + 9 * s, 12 * s, 8 * s, m * 0.5, 0, Math.PI * 2); c.fill();
disc(c, x + m * 17 * s, y - 10 * s, 3.4 * s, '#ffffff');
}
c.fillStyle = '#3a3a4a';
c.beginPath(); c.ellipse(x, y, 4 * s, 15 * s, 0, 0, Math.PI * 2); c.fill();
line(c, x, y - 13 * s, x - 9 * s, y - 24 * s, '#3a3a4a', 2);
line(c, x, y - 13 * s, x + 9 * s, y - 24 * s, '#3a3a4a', 2);
}
