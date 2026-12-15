// paint-kit.js — tiny deterministic drawing helpers shared by every scene painter.
// Both panels call the same painter with the same seed, so the two pictures are
// identical except where a painter deliberately changes a listed difference.
export function seeded(seed) {
let s = seed >>> 0;
return () => {
s = (s * 1664525 + 1013904223) >>> 0;
return s / 4294967296;
};
}
export function rr(c, x, y, w, h, r) {
c.beginPath();
c.moveTo(x + r, y);
c.arcTo(x + w, y, x + w, y + h, r);
c.arcTo(x + w, y + h, x, y + h, r);
c.arcTo(x, y + h, x, y, r);
c.arcTo(x, y, x + w, y, r);
c.closePath();
}
export function box(c, x, y, w, h, fill, r = 0) {
c.fillStyle = fill;
if (r > 0) { rr(c, x, y, w, h, r); c.fill(); } else c.fillRect(x, y, w, h);
}
export function disc(c, x, y, r, fill) {
c.fillStyle = fill;
c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ring(c, x, y, r, stroke, width = 3) {
c.strokeStyle = stroke; c.lineWidth = width;
c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
}
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
c.fillStyle = fill;
c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, width = 3) {
c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round';
c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function sky(c, top, bottom, w = 600, h = 500) {
const g = c.createLinearGradient(0, 0, 0, h);
g.addColorStop(0, top); g.addColorStop(1, bottom);
c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function cloud(c, x, y, s, fill) {
c.fillStyle = fill;
for (const [dx, dy, r] of [[0, 0, 26], [26, 4, 20], [-27, 5, 19], [8, -11, 20]]) {
c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
}
box(c, x - 42 * s, y, 86 * s, 17 * s, fill, 8 * s);
}
export function gull(c, x, y, s, stroke) {
c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = 'round';
c.beginPath();
c.moveTo(x - 13 * s, y);
c.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
c.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
c.stroke();
}
export function stars(c, seed, n, ymax, fill = '#fff6d8') {
const rnd = seeded(seed);
for (let i = 0; i < n; i++) {
const x = rnd() * 600, y = rnd() * ymax, r = 0.8 + rnd() * 1.7;
disc(c, x, y, r, fill);
}
}
export function windowPane(c, x, y, w, h, lit, frame = '#4a3421') {
box(c, x - 3, y - 3, w + 6, h + 6, frame, 3);
box(c, x, y, w, h, lit ? '#ffd970' : '#33415e', 2);
line(c, x + w / 2, y, x + w / 2, y + h, frame, 2);
line(c, x, y + h / 2, x + w, y + h / 2, frame, 2);
}
export function lampPost(c, x, y, h, glow = '#ffca5f') {
line(c, x, y, x, y - h, '#2c2c38', 5);
disc(c, x, y - h - 8, 15, 'rgba(255,202,95,0.28)');
disc(c, x, y - h - 8, 8, glow);
ring(c, x, y - h - 8, 10, '#2c2c38', 2.5);
}
export function pine(c, x, y, s, green = '#2e6b4f', snow = null) {
box(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#5a3d24');
for (let i = 0; i < 3; i++) {
const w = (52 - i * 12) * s, ty = y - 14 * s - i * 30 * s;
tri(c, x - w / 2, ty, x + w / 2, ty, x, ty - 42 * s, green);
if (snow) tri(c, x - w / 4, ty - 20 * s, x + w / 4, ty - 20 * s, x, ty - 42 * s, snow);
}
}
export function text(c, str, x, y, size, fill, align = 'center', weight = 'bold') {
c.fillStyle = fill;
c.font = weight + ' ' + size + 'px Georgia, serif';
c.textAlign = align; c.textBaseline = 'middle';
c.fillText(str, x, y);
}
