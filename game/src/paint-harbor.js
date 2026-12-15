// paint-harbor.js — the Twinpost Harbor scene (levels 1 and 6).
// variant 0 paints the left picture, variant 1 the right; `set` picks which
// difference list is active ('dawn' for level 1, 'dusk' for the harder remix).
import { box, cloud, disc, gull, lampPost, line, pine, ring, seeded, sky, stars, text, tri, windowPane } from './paint-kit.js';

export function paintHarbor(c, variant, set) {
const dusk = set === 'dusk';
const changed = (id) => variant === 1 && HARBOR_DIFFS[set].some((d) => d.id === id);
sky(c, dusk ? '#2b2a5e' : '#7ec8e8', dusk ? '#e87a5d' : '#fde9c8');
if (dusk) stars(c, 41, 46, 190);
disc(c, 92, dusk ? 118 : 74, 34, dusk ? '#ffb36b' : '#fff3b0');
disc(c, 92, dusk ? 118 : 74, 44, dusk ? 'rgba(255,150,90,0.25)' : 'rgba(255,243,176,0.35)');
cloud(c, 215, 62, 0.95, dusk ? '#6a5a8e' : '#ffffff');
cloud(c, 430, 44, 0.75, dusk ? '#7a689e' : '#ffffff');
cloud(c, 330, 108, 0.6, dusk ? '#5d4e82' : '#f4fbff');
gull(c, 255, 128, 1, dusk ? '#2e2a4a' : '#3d5a73');
gull(c, 300, 148, 0.8, dusk ? '#2e2a4a' : '#3d5a73');
if (!changed('gull')) gull(c, 362, 96, 0.9, dusk ? '#2e2a4a' : '#3d5a73');
// distant headland + pines
tri(c, -20, 300, 190, 300, 60, 205, dusk ? '#3d4470' : '#5d8a72');
tri(c, 90, 300, 300, 300, 205, 228, dusk ? '#343c66' : '#4c7a63');
pine(c, 58, 262, 0.62, dusk ? '#2c4a44' : '#2e6b4f');
pine(c, 112, 282, 0.5, dusk ? '#2c4a44' : '#2e6b4f');
pine(c, 168, 288, 0.42, dusk ? '#2c4a44' : '#35755a');
// sea
const sea = c.createLinearGradient(0, 300, 0, 500);
sea.addColorStop(0, dusk ? '#3a4a8a' : '#3e9bc4');
sea.addColorStop(1, dusk ? '#232c5e' : '#1f6f9e');
c.fillStyle = sea; c.fillRect(0, 300, 600, 200);
const rnd = seeded(7);
c.strokeStyle = dusk ? 'rgba(255,190,140,0.5)' : 'rgba(255,255,255,0.55)';
c.lineWidth = 2.4; c.lineCap = 'round';
for (let i = 0; i < 34; i++) {
const x = rnd() * 580 + 8, y = 312 + rnd() * 168, w = 14 + rnd() * 30;
c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke();
}
// sun path on the water
box(c, 66, 306, 52, 188, dusk ? 'rgba(255,160,100,0.20)' : 'rgba(255,240,170,0.28)');
// lighthouse on its rock (right)
tri(c, 448, 352, 592, 352, 528, 292, dusk ? '#4a4266' : '#7a7f8a');
tri(c, 478, 352, 570, 352, 528, 308, dusk ? '#554c74' : '#8b9099');
for (let i = 0; i < 4; i++) {
const y = 292 - i * 34, w = 46 - i * 4;
box(c, 522 - w / 2, y - 34, w, 34, i % 2 === 0 ? '#f6f1e4' : (changed('band') ? '#2a9d8f' : '#d64541'));
}
box(c, 498, 132, 48, 10, '#33334a', 3);
box(c, 506, 104, 32, 30, '#ffd970', 3);
line(c, 522, 104, 522, 134, '#33334a', 3);
tri(c, 498, 104, 546, 104, 522, 76, '#33334a');
line(c, 522, 76, 522, 52, '#33334a', 3);
tri(c, 522, 52, 522, 68, 550, 60, changed('flag') ? '#2a9d8f' : '#e63946');
windowPane(c, 514, 196, 16, 20, true);
windowPane(c, 514, 262, 16, 20, dusk);
// clock on the lighthouse base
disc(c, 522, 322, 15, '#f6f1e4');
ring(c, 522, 322, 15, '#33334a', 3);
line(c, 522, 322, 522, 311, '#33334a', 3);
line(c, 522, 322, changed('clock') ? 513 : 531, changed('clock') ? 328 : 322, '#33334a', 3);
// cottages along the quay (left)
cottage(c, 26, 236, 104, 78, dusk ? '#8a5a6e' : '#f2d5a0', '#b84a39', changed('window'), dusk);
cottage(c, 142, 252, 88, 62, dusk ? '#6e6a9e' : '#bfe3dd', '#2a7f76', false, dusk);
// chimney smoke on the first cottage
if (!changed('smoke')) {
disc(c, 52, 208, 9, 'rgba(255,255,255,0.85)');
disc(c, 62, 192, 12, 'rgba(255,255,255,0.7)');
disc(c, 76, 174, 15, 'rgba(255,255,255,0.5)');
}
// quay + planks
box(c, 0, 314, 470, 26, dusk ? '#5e4a3a' : '#8a6a4a');
for (let x = 6; x < 466; x += 30) line(c, x, 316, x, 338, 'rgba(0,0,0,0.22)', 2);
for (let x = 24; x < 470; x += 74) box(c, x, 340, 12, 44, dusk ? '#4a382a' : '#6e5338');
// fishing boat
boat(c, 196, 392, changed('sail'), dusk);
boat(c, 392, 448, false, dusk, 0.72);
// buoy
disc(c, 316, 436, 13, changed('buoy') ? '#f2c14e' : '#e63946');
box(c, 303, 430, 26, 7, '#f6f1e4');
line(c, 316, 423, 316, 410, '#33334a', 3);
disc(c, 316, 408, 4, '#ffd970');
// crates, barrels, rope on the quay
crate(c, 408, 282, 34);
crate(c, 444, 282, 34);
if (!changed('crate')) crate(c, 426, 248, 34);
barrel(c, 366, 290);
barrel(c, 340, 292);
ring(c, 292, 302, 13, '#c9a86a', 5);
ring(c, 292, 302, 6, '#c9a86a', 4);
if (!changed('rope')) ring(c, 262, 304, 10, '#c9a86a', 4);
// fish sign pointing along the quay
box(c, 238, 258, 6, 56, '#5a3d24');
const dir = changed('sign') ? -1 : 1;
c.fillStyle = '#2a7f76';
c.beginPath();
c.moveTo(241 - 34 * dir, 244); c.lineTo(241 + 26 * dir, 244); c.lineTo(241 + 42 * dir, 256);
c.lineTo(241 + 26 * dir, 268); c.lineTo(241 - 34 * dir, 268); c.closePath(); c.fill();
text(c, 'FISH', 241, 257, 15, '#f6f1e4');
lampPost(c, 118, 314, 56);
lampPost(c, 452, 314, 56);
// string of bulbs between the lamps
c.strokeStyle = 'rgba(40,36,60,0.7)'; c.lineWidth = 2;
c.beginPath(); c.moveTo(118, 252); c.quadraticCurveTo(285, 292, 452, 252); c.stroke();
for (let i = 0; i < 9; i++) {
const t = (i + 0.5) / 9;
const x = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 285 + t * t * 452;
const y = (1 - t) * (1 - t) * 252 + 2 * (1 - t) * t * 292 + t * t * 252;
const colors = ['#ffca5f', '#ff8fa3', '#7fe0c3', '#8ecae6'];
disc(c, x, y + 7, 5.5, changed('bulb') && i === 4 ? '#f6f1e4' : colors[i % 4]);
}
}
function cottage(c, x, y, w, h, wall, roof, darkWindow, dusk) {
box(c, x, y, w, h, wall, 3);
tri(c, x - 8, y + 4, x + w + 8, y + 4, x + w / 2, y - 38, roof);
box(c, x + 12, y - 30, 14, 26, '#8a5a4a');
windowPane(c, x + 14, y + 16, 20, 24, !darkWindow);
windowPane(c, x + w - 34, y + 16, 20, 24, true);
box(c, x + w / 2 - 11, y + h - 38, 22, 38, '#5a3d24', 8);
disc(c, x + w / 2 + 6, y + h - 19, 2.6, '#ffd970');
if (dusk) box(c, x, y + h - 8, w, 8, 'rgba(20,16,50,0.25)');
}
function boat(c, x, y, plainSail, dusk, s = 1) {
c.save(); c.translate(x, y); c.scale(s, s);
line(c, 0, 6, 0, -92, '#5a3d24', 5);
tri(c, 4, -90, 4, -16, 52, -16, '#f6f1e4');
if (!plainSail) {
c.save();
c.beginPath(); c.moveTo(4, -90); c.lineTo(4, -16); c.lineTo(52, -16); c.closePath(); c.clip();
box(c, 0, -66, 56, 13, '#e63946');
box(c, 0, -40, 56, 13, '#2a9d8f');
c.restore();
}
tri(c, -4, -84, -4, -16, -40, -16, dusk ? '#e8b4b8' : '#ffd9a0');
tri(c, -62, 0, 66, 0, 44, 30, '#b84a39');
tri(c, -62, 0, 66, 0, 58, 12, '#8a3628');
box(c, -14, -14, 30, 15, '#f2d5a0', 3);
disc(c, 34, 14, 6, '#f6f1e4'); ring(c, 34, 14, 6, '#e63946', 3);
c.restore();
}
function crate(c, x, y, s) {
box(c, x, y, s, s, '#c99a5e', 2);
line(c, x, y, x + s, y + s, '#8a6a3e', 3);
line(c, x + s, y, x, y + s, '#8a6a3e', 3);
c.strokeStyle = '#8a6a3e'; c.lineWidth = 3; c.strokeRect(x + 2, y + 2, s - 4, s - 4);
}
function barrel(c, x, y) {
box(c, x, y, 24, 26, '#9a6a42', 7);
line(c, x + 1, y + 8, x + 23, y + 8, '#5a3d24', 3);
line(c, x + 1, y + 18, x + 23, y + 18, '#5a3d24', 3);
}
export const HARBOR_DIFFS = {
dawn: [
{ id: 'flag', x: 536, y: 60, r: 30, label: 'Lighthouse flag changed colour' },
{ id: 'gull', x: 362, y: 96, r: 28, label: 'A gull flew away' },
{ id: 'window', x: 48, y: 264, r: 28, label: 'A cottage window went dark' },
{ id: 'sail', x: 220, y: 348, r: 38, label: 'The sail lost its stripes' },
{ id: 'crate', x: 443, y: 265, r: 30, label: 'The top crate is gone' },
{ id: 'buoy', x: 316, y: 430, r: 28, label: 'The buoy changed colour' },
{ id: 'sign', x: 241, y: 256, r: 36, label: 'The FISH sign flipped' },
],
dusk: [
{ id: 'flag', x: 536, y: 60, r: 28, label: 'Lighthouse flag changed colour' },
{ id: 'gull', x: 362, y: 96, r: 26, label: 'A gull flew away' },
{ id: 'smoke', x: 62, y: 192, r: 34, label: 'The chimney smoke vanished' },
{ id: 'window', x: 48, y: 264, r: 26, label: 'A cottage window went dark' },
{ id: 'sail', x: 220, y: 348, r: 36, label: 'The sail lost its stripes' },
{ id: 'crate', x: 443, y: 265, r: 28, label: 'The top crate is gone' },
{ id: 'buoy', x: 316, y: 430, r: 26, label: 'The buoy changed colour' },
{ id: 'sign', x: 241, y: 256, r: 34, label: 'The FISH sign flipped' },
{ id: 'clock', x: 522, y: 322, r: 26, label: 'The harbour clock tells another time' },
{ id: 'band', x: 522, y: 241, r: 32, label: 'A lighthouse stripe changed colour' },
{ id: 'rope', x: 262, y: 304, r: 26, label: 'A coil of rope is missing' },
{ id: 'bulb', x: 285, y: 279, r: 26, label: 'One festoon bulb went pale' },
],
};
