// Adornos navideños: pino, guirnaldas, cascanueces, máquinas, muebles, casitas…
import * as T from 'three';
import { Kit, azar } from './kit.js';
import { regalo, kitJuguete } from './juguetes.js';
import { COLORES } from './datos.js';

const R = azar(1225); export const rr = (a, b) => a + R() * (b - a), el = a => a[R() * a.length | 0];
const PI = Math.PI, W = '#fff4e2', ROJO = '#c4212c', MAD = '#8a5230', MAD2 = '#5e3219', VER = '#17633a', ORO = '#f0b83a', COBRE = '#c98246', N = '#24242a', PIEL = '#f2c09a';
export const PINO = ['#0e4527', '#145634', '#1a6a3d', '#227a47'], BOLAS = ['#e01f30', ORO, '#e01f30', '#dfe6f2', ORO, '#1c9a4a', '#e01f30', '#2a6be0'];
export const LC = ['#ff4a4a', '#ffd34d', '#4dff88', '#5ab0ff', '#ff7fe0'], PARES = [['#d3202c', '#ffd34d'], ['#1f8a45', '#fff'], ['#2559c9', '#fff'], ['#f7f0e2', '#d3202c'], ['#8a43cf', '#ffd34d'], ['#ff8fbf', '#fff']];
export const luces = [], halos = []; // bombillitas y resplandores
export const bombilla = (x, y, z, c) => luces.push([x, y, z, c]);
export const halo = (x, y, z, r, c = '#ffb45a', i = 0.5) => halos.push([x, y, z, r, c, i]);

const dirAl = () => { const y = rr(-1, 1), a = rr(0, 6.283), q = Math.sqrt(1 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q]; };
export function follaje(k, p, n, largo, w) { for (let i = 0; i < n; i++) k.aguja(el(PINO), p, dirAl(), largo * rr(0.7, 1.15), w); return k; }
export function guirnalda(k, a, b, caida, n = 14, verde = true, g = 0.2, dens = 15) {
  let p = null; const L = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), cada = Math.max(3, Math.round(L * dens / n)), v = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * PI) * caida, a[2] + (b[2] - a[2]) * t];
    if (p) { k.tubo(verde ? PINO[1] : '#2a3a30', verde ? g * 0.32 : 0.02, p, q, 0, 5); if (verde) for (let j = 0; j < cada; j++) { const u = (j + R()) / cada; for (let m = 0; m < 3; m++) v[m] = p[m] + (q[m] - p[m]) * u; k.aguja(el(PINO), v, dirAl(), g * rr(0.8, 1.3), g * 0.17); } if (verde && i % 3 === 1) k.sph(el(BOLAS), g * 0.42, [q[0], q[1] - g * 0.85, q[2]], undefined, 0, 7); }
    if (i && i < n) bombilla(q[0], q[1] - g * 0.6, q[2], LC[i % 5]); p = q;
  }
}
export function lazo(k, c, p, s, ry = 0) { const q = new Kit(); for (const x of [-1, 1]) q.sph(c, [0.5, 0.3, 0.16], [x * 0.48, 0.08, 0], [0, 0, x * 0.35], 0, 10).rbox(c, [0.26, 0.95, 0.07], 0.03, [x * 0.24, -0.55, 0], [0, 0, x * 0.3]); q.sph(ORO, 0.2, [0, 0, 0.08], undefined, 0, 9); k.put(q, p, [0, ry, 0], s); }
export function corona(k, p, r, ry = 0) {
  const q = new Kit(), n = Math.round(60 + r * 90); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rr(-0.05, 0.05), d = dirAl(), b = r * rr(0.88, 1.12); d[0] += Math.cos(a + 1.3) * 0.8; d[1] += Math.sin(a + 1.3) * 0.8; d[2] = Math.abs(d[2]) * 0.8; const L = Math.hypot(...d); q.aguja(el(PINO), [Math.cos(a) * b, Math.sin(a) * b, 0], d.map(x => x / L), r * rr(0.28, 0.42), r * 0.055); }
  for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3; q.sph(BOLAS[i % 3 === 0 ? 1 : i % 3 === 1 ? 0 : 3], r * 0.11, [Math.cos(a) * r, Math.sin(a) * r, r * 0.24], undefined, 0, 9); }
  lazo(q, '#d3202c', [0, -r * 0.95, r * 0.3], r * 0.62); k.put(q, p, [0, ry, 0]);
  for (let i = 0; i < 12; i++) { const a = i * PI / 6, x = Math.cos(a) * r, z = r * 0.32; bombilla(p[0] + x * Math.cos(ry) + z * Math.sin(ry), p[1] + Math.sin(a) * r, p[2] - x * Math.sin(ry) + z * Math.cos(ry), '#ffdf8a'); }
}
export function baston(k, x, z, h, r = 0.09, ry = 0) { const n = Math.round(h / 0.3); for (let i = 0; i < n; i++) k.cyl(i % 2 ? ROJO : W, [r, r, h / n], [x, (i + 0.5) * h / n, z], undefined, 0, 10); const s = r * 3.2; for (let i = 0; i < 6; i++) k.tor(i % 2 ? W : ROJO, [s, r, PI / 6 + 0.02], [x + Math.cos(ry) * s, h, z - Math.sin(ry) * s], [0, ry, i * PI / 6], 0, 3); lazo(k, '#1f8a45', [x, h * 0.72, z - r * 1.3], r * 2.6, PI); lazo(k, '#1f8a45', [x, h * 0.72, z + r * 1.3], r * 2.6); }
// Pino tupido: ramas en espiral con punta clara (o nevada).
export function arbol(k, x, y, z, h, rad, ramas, op = {}) {
  k.cyl('#0b361f', [0.02, rad * 0.6, h * 0.95], [x, y + h * 0.5, z], undefined, 0, 10);
  for (let i = 0; i < ramas; i++) {
    const t = Math.pow((i + 0.5) / ramas, 1.35), a = i * 2.39996 + rr(-0.2, 0.2), yy = y + t * h * 0.97, ro = rad * (1 - t) ** 0.92 * rr(0.84, 1.06) + 0.05, C = Math.cos(a), S = Math.sin(a), L = Math.max(0.22, ro * 0.5) * (op.g || 1), m = op.m || 6, nor = [C * 0.86, 0.5, S * 0.86];
    for (let j = 0; j < m; j++) { const da = (j - (m - 1) / 2) * 0.34, c = Math.cos(a + da), s = Math.sin(a + da), dy = rr(-0.42, 0.05), q = Math.sqrt(1 - dy * dy); k.aguja(op.nieve && R() < 0.62 ? '#c9dcf5' : el(PINO), [x + C * (ro - L * 0.8), yy + L * 0.22, z + S * (ro - L * 0.8)], [c * q, dy, s * q], L * rr(0.85, 1.12), L * 0.13, nor, op.nieve ? 2.2 : 1.9); }
  }
}
const G2 = '#c9ccd4';
export function cascanueces(alto = 3.4, c = '#c4212c') {
  const k = new Kit(), A = '#1f3f8f'; k.cyl(VER, [0.52, 0.58, 0.2], [0, 0.1, 0], undefined, 0, 16).cyl(ORO, [0.54, 0.54, 0.05], [0, 0.21, 0], undefined, 0, 16);
  for (const s of [-1, 1]) k.sph(N, [0.15, 0.1, 0.22], [s * 0.18, 0.29, 0.07]).cyl(N, [0.14, 0.13, 0.42], [s * 0.18, 0.5, 0]).cyl(ORO, [0.15, 0.15, 0.05], [s * 0.18, 0.72, 0]).cyl(W, [0.16, 0.14, 0.45], [s * 0.18, 0.96, 0]).cyl(c, [0.11, 0.1, 0.75], [s * 0.46, 1.52, 0.02], [0, 0, s * 0.08]).sph(ORO, [0.19, 0.09, 0.19], [s * 0.42, 1.92, 0]).cyl(ORO, [0.115, 0.115, 0.07], [s * 0.49, 1.22, 0.02]).sph(PIEL, 0.11, [s * 0.5, 1.1, 0.03]);
  k.cyl(c, [0.36, 0.4, 0.85], [0, 1.5, 0], undefined, 0, 16).cyl(N, [0.405, 0.41, 0.12], [0, 1.2, 0], undefined, 0, 16).box(ORO, [0.17, 0.15, 0.05], [0, 1.2, 0.4]).cyl(c, [0.4, 0.46, 0.2], [0, 1.08, 0], undefined, 0, 16); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.sph(ORO, 0.035, [s * 0.13, 1.36 + i * 0.14, 0.37 - i * 0.004], undefined, 0, 7).box(ORO, [0.2, 0.025, 0.02], [s * 0.1, 1.36 + i * 0.14, 0.375], [0, 0, 0]);
  k.cyl(ORO, [0.2, 0.22, 0.07], [0, 1.95, 0]).rbox(PIEL, [0.56, 0.62, 0.5], 0.12, [0, 2.26, 0]).box('#1a0f0c', [0.34, 0.1, 0.02], [0, 2.09, 0.25]).box('#fff', [0.28, 0.05, 0.03], [0, 2.115, 0.25]).sph('#ec8d7c', 0.06, [0, 2.28, 0.27]).box(W, [0.24, 0.34, 0.08], [0, 1.9, 0.27], [0.1, 0, 0]);
  for (const s of [-1, 1]) k.sph('#fff', [0.065, 0.075, 0.03], [s * 0.13, 2.38, 0.245]).sph(N, [0.032, 0.04, 0.02], [s * 0.125, 2.38, 0.272]).sph(W, [0.15, 0.05, 0.05], [s * 0.12, 2.2, 0.27], [0, 0, s * -0.4]).sph('#f0907c', [0.06, 0.05, 0.02], [s * 0.2, 2.24, 0.245]).sph(W, [0.08, 0.02, 0.03], [s * 0.13, 2.48, 0.25], [0, 0, -s * 0.2]).rbox(W, [0.1, 0.5, 0.42], 0.04, [s * 0.29, 2.2, -0.03]);
  k.cyl(N, [0.36, 0.31, 0.62], [0, 2.86, 0], undefined, 0, 18).cyl(ORO, [0.325, 0.32, 0.08], [0, 2.59, 0], undefined, 0, 18).cyl(ORO, [0.37, 0.365, 0.06], [0, 3.15, 0], undefined, 0, 18).box(N, [0.5, 0.03, 0.2], [0, 2.56, 0.32], [0.25, 0, 0]).sph(ORO, [0.13, 0.15, 0.04], [0, 2.86, 0.34]).sph(c, [0.09, 0.24, 0.09], [0, 3.32, 0.2]);
  // detalles: barba, rizos, ojos vivos, botones, galones, sable y pedestal pintado
  for (let i = 0; i < 90; i++) { const u = (i % 15) / 14 * 2 - 1, f = i / 15 | 0; k.aguja(W, [u * 0.13, 2.03 - f * 0.045, 0.3 + (1 - u * u) * 0.025], [u * 0.35, -1, 0.18 + f * 0.05], 0.16, 0.022, [u * 0.4, 0, 0.9], 1.05); }
  for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.sph(W, [0.075, 0.07, 0.1], [s * 0.33, 2.42 - i * 0.105, 0.09], undefined, 0, 9); k.sph('#2f74c9', [0.04, 0.05, 0.02], [s * 0.127, 2.38, 0.262], undefined, 0, 10).sph(N, [0.02, 0.026, 0.012], [s * 0.126, 2.38, 0.279], undefined, 0, 8).sph('#fff', 0.011, [s * 0.126 + 0.012, 2.395, 0.288], undefined, 0.4, 6).box('#8a5a2c', [0.012, 0.16, 0.012], [s * 0.18, 2.09, 0.258]);
    for (let i = 0; i < 7; i++) { const a = -1.4 + i * 0.47; k.cyl(ORO, [0.018, 0.026, 0.12], [s * 0.42 + Math.sin(a) * 0.17, 1.85, Math.cos(a) * 0.17], undefined, 0, 6); } for (let i = 0; i < 3; i++) k.tor(ORO, [0.112, 0.012], [s * (0.485 - i * 0.004), 1.3 + i * 0.05, 0.02], [PI / 2, 0, s * 0.08], 0, 14); k.box(ORO, [0.025, 0.42, 0.02], [s * 0.18 + s * 0.13, 0.96, 0.06]).tor(ORO, [0.135, 0.012], [s * 0.18, 0.62, 0], [PI / 2, 0, 0], 0, 14); }
  for (let i = 0; i < 12; i++) { const a = i * 0.5236; k.sph(i % 2 ? ORO : c, 0.04, [Math.cos(a) * 0.56, 0.11, Math.sin(a) * 0.56], undefined, 0, 8); if (i < 9) k.sph(i % 2 ? '#fff' : ORO, 0.022, [Math.sin(-1.2 + i * 0.3) * 0.375, 3.02 - Math.cos((i - 4) * 0.35) * 0.09, Math.cos(-1.2 + i * 0.3) * 0.375], undefined, 0, 7); }
  k.tubo(ORO, 0.02, [-0.36, 1.86, 0.2], [0.34, 1.26, 0.36], 0, 6).tubo('#fff', 0.045, [-0.35, 1.84, 0.17], [0.34, 1.24, 0.34], 0, 6).tubo(G2, 0.022, [0.54, 1.1, 0.12], [0.6, 0.35, 0.42], 0, 7).sph(ORO, [0.07, 0.03, 0.07], [0.54, 1.08, 0.13]).tubo(ORO, 0.02, [0.54, 1.1, 0.12], [0.52, 1.24, 0.06], 0, 7); for (let i = 0; i < 60; i++) { const y = 1 - 2 * (i + 0.5) / 60, a = i * 2.4, R = Math.sqrt(1 - y * y); k.aguja(c, [Math.cos(a) * R * 0.07, 3.32 + y * 0.2, 0.2 + Math.sin(a) * R * 0.07], [Math.cos(a) * R, 0.7, Math.sin(a) * R], 0.1, 0.02, [Math.cos(a) * R, y, Math.sin(a) * R], 1.4); }
  const q = new Kit(); q.put(k, [0, 0, 0], undefined, alto / 3.4); return q;
}
export function geoEngranaje(r = 1, dientes = 12, g = 0.18) {
  const s = new T.Shape(), n = dientes * 4; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, q = i % 4 < 2 ? r : r * 0.82; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  for (let i = 0; i < 5; i++) { const a = i * 1.2566, h = new T.Path(); h.absarc(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.19, 0, 6.283, true); s.holes.push(h); }
  const k = new Kit(); k.raw(new T.ExtrudeGeometry(s, { depth: g, bevelEnabled: false, curveSegments: 6 }), COBRE, new T.Matrix4()); k.cyl(ORO, [r * 0.2, r * 0.2, g * 2.2], [0, 0, g / 2], [PI / 2, 0, 0], 0, 12); return k.geo();
}
export function tubo(k, pts, r = 0.1, c = COBRE) { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); k.tubo(c, r, a, b, 0, 9).sph(c, r * 1.22, b, undefined, 0, 9); for (let u = 1.5; u < L - 0.5; u += 3) k.sph(ORO, r * 1.35, a.map((v, m) => v + (b[m] - v) * u / L), undefined, 0, 8); } }
// Mueble de casillas lleno de regalos y juguetes. Frente hacia +z.
export function casillero(w, h, nx, ny, color, juguetes, jug = 0.3) {
  const k = new Kit(), d = 0.75, cw = w / nx, ch = h / ny; k.box(MAD2, [w, h, 0.06], [0, h / 2, -d / 2]).rbox(MAD, [w + 0.3, 0.16, d + 0.2], 0.04, [0, h + 0.08, 0]).box(color, [w + 0.12, 0.14, d + 0.06], [0, h - 0.05, 0.01]);
  for (let i = 0; i <= nx; i++) k.box(i % nx ? MAD : color, [i % nx ? 0.07 : 0.16, h, d], [-w / 2 + i * cw, h / 2, 0]); for (let j = 0; j < ny; j++) k.box(MAD, [w, 0.07, d], [0, j * ch + 0.035, 0]);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = -w / 2 + (i + 0.5) * cw, y = j * ch + 0.07; if (R() < jug) { const t = el(juguetes), s = Math.min(1.35, ch / 0.62); k.put(kitJuguete(t, el(COLORES[t]), true), [x, y, 0.08], [0, rr(-0.5, 0.5), 0], s); }
    else { const n = R() < 0.25 ? 2 : 1; for (let m = 0; m < n; m++) { const [a, b] = el(PARES), g = Math.min(cw * (n > 1 ? 0.42 : 0.74), 0.75) * rr(0.8, 1), e = ch * rr(0.34, 0.6); Kit.bajo = true; k.put(regalo(a, b, g, e, Math.min(0.6, g), n < 2), [x + (n > 1 ? (m - 0.5) * cw * 0.46 : 0), y, 0.03], [0, rr(-0.25, 0.25), 0]); Kit.bajo = false; } }
  }
  return k;
}
export function candelabro(k, x, y, z, techo, r = 1.5) {
  k.tubo(N, 0.035, [x, y + 1.5, z], [x, techo, z], 0, 5).tor(MAD, [r, 0.1], [x, y, z], [PI / 2, 0, 0], 0, 28).tor(ORO, [r * 1.02, 0.035], [x, y + 0.1, z], [PI / 2, 0, 0], 0, 28).sph(ORO, 0.16, [x, y + 1.5, z]);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2; k.tubo(N, 0.02, [x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x, y + 1.5, z], 0, 4); }
  const n = Math.round(r * 95); for (let i = 0; i < n; i++) { const a = i / n * 6.283; k.aguja(el(PINO), [x + Math.cos(a) * r, y - 0.05, z + Math.sin(a) * r], dirAl(), rr(0.2, 0.32), 0.04); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) * PI / 4, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; k.cyl(ORO, [0.12, 0.06, 0.08], [X, y + 0.14, Z], undefined, 0, 9).cyl('#fff0d0', [0.055, 0.055, 0.34], [X, y + 0.34, Z], undefined, 0.15, 8).sph('#ffc04a', [0.045, 0.1, 0.045], [X, y + 0.6, Z], undefined, 2.2, 7).sph(BOLAS[i % 2], 0.14, [X, y - 0.3, Z], undefined, 0, 9); halo(X, y + 0.6, Z, 0.7, '#ffae4a', 0.5); }
  halo(x, y + 0.5, z, 3.4, '#ff9d42', 0.16);
}
export function aplique(k, x, y, z, ry) { // vela de pared
  const nx = Math.sin(ry), nz = Math.cos(ry), q = d => [x + nx * d, y, z + nz * d]; k.sph(ORO, [0.13, 0.22, 0.06], q(0.03), [0, ry, 0], 0, 10).tubo(ORO, 0.025, q(0.04), [x + nx * 0.26, y - 0.08, z + nz * 0.26], 0, 6).cyl(ORO, [0.1, 0.05, 0.06], [x + nx * 0.28, y, z + nz * 0.28], undefined, 0, 9).cyl('#fff0d0', [0.05, 0.05, 0.24], [x + nx * 0.28, y + 0.15, z + nz * 0.28], undefined, 0.2, 8).sph('#ffc04a', [0.04, 0.09, 0.04], [x + nx * 0.28, y + 0.35, z + nz * 0.28], undefined, 2.2, 7); halo(x + nx * 0.34, y + 0.36, z + nz * 0.34, 1.3, '#ff9d42', 0.42);
}
export function ventana(k, p, ry, w = 2, h = 2.6, op = {}) {
  const q = new Kit(), cal = op.calida, M = op.marco || W; const v = q.verts; q.quad('#ffffff', [-w / 2, -h / 2, 0.03], [w / 2, -h / 2, 0.03], [w / 2, h / 2, 0.03], [-w / 2, h / 2, 0.03], h / 4, 0.001);
  const a = new T.Color(cal ? '#ffd27a' : '#5f8fd6'), b = new T.Color(cal ? '#ff9a3a' : '#0c1c48'), c = new T.Color(); for (let i = v; i < q.verts; i++) { const t = q.pos[i * 3 + 1] / h + 0.5; c.lerpColors(a, b, Math.pow(t, 0.7)); const f = cal ? 1.7 : 1.1; q.col[i * 3] = c.r * f; q.col[i * 3 + 1] = c.g * f; q.col[i * 3 + 2] = c.b * f; }
  if (!cal) { for (let i = 0; i < 9; i++) q.box('#dfeaff', [0.03, 0.03, 0.01], [rr(-w * 0.45, w * 0.45), rr(0, h * 0.45), 0.035], [0, 0, 0.78], 0.8); q.cyl('#0f3a2c', [0.01, w * 0.17, h * 0.34], [w * 0.2, -h * 0.3, 0.02], undefined, 0, 5).sph('#dbe9ff', [w * 0.5, h * 0.12, 0.03], [0, -h * 0.47, 0.03], undefined, 0.25); }
  for (const u of [-w / 2, 0, w / 2]) q.box(M, [0.12, h + 0.2, 0.14], [u, 0, 0.06]); for (const u of [-h / 2, -h / 6, h / 6, h / 2]) q.box(M, [w + 0.12, 0.1, 0.13], [0, u, 0.06]); q.rbox(M, [w + 0.5, 0.14, 0.34], 0.04, [0, -h / 2 - 0.1, 0.14]).rbox(M, [w + 0.4, 0.2, 0.22], 0.05, [0, h / 2 + 0.12, 0.09]);
  q.sph('#f4faff', [w * 0.48, 0.13, 0.13], [0, -h / 2 + 0.02, 0.16]); if (op.cortina) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.cyl('#a11a26', [0.11, 0.14, h + 0.3], [s * (w / 2 + 0.12 + i * 0.16), 0, 0.17 + (i % 2) * 0.06], undefined, 0, 7); q.tubo(ORO, 0.04, [-w / 2 - 0.9, h / 2 + 0.25, 0.22], [w / 2 + 0.9, h / 2 + 0.25, 0.22]); for (const s of [-1, 1]) q.rbox(ORO, [0.72, 0.09, 0.3], 0.03, [s * (w / 2 + 0.36), -h * 0.1, 0.2]).sph(ORO, 0.09, [s * (w / 2 + 0.95), h / 2 + 0.25, 0.22]); }
  if (op.nieve) for (let x = -w / 2; x < w / 2; x += 0.3) q.aguja('#dcebff', [x, -h / 2 - 0.15, 0.24], [0, -1, 0], rr(0.12, 0.35), 0.035);
  k.put(q, p, [0, ry, 0]); if (cal) halo(p[0] + Math.sin(ry) * 0.5, p[1], p[2] + Math.cos(ry) * 0.5, Math.max(w, h) * 1.3, '#ff9d42', 0.28);
}
export function farol(k, x, y, z, techo, g = 1) {
  if (techo) k.tubo('#2b2320', 0.025, [x, y + 0.5, z], [x, techo, z], 0, 5); k.cyl(ORO, [0.06 * g, 0.36 * g, 0.24 * g], [x, y + 0.44 * g, z], undefined, 0, 8).cyl('#ffc873', [0.24 * g, 0.19 * g, 0.55 * g], [x, y + 0.05 * g, z], undefined, 1.5, 8).cyl(ORO, [0.22 * g, 0.12 * g, 0.1 * g], [x, y - 0.27 * g, z], undefined, 0, 8);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; k.tubo(ORO, 0.02 * g, [x + Math.cos(a) * 0.21 * g, y - 0.24 * g, z + Math.sin(a) * 0.21 * g], [x + Math.cos(a) * 0.27 * g, y + 0.34 * g, z + Math.sin(a) * 0.27 * g], 0, 4); } halo(x, y + 0.05, z, 2.1 * g, '#ffa648', 0.55);
}
export function maquina() { // empaca regalos: tolva, cuerpo, medidores y tobogán. Frente hacia +z
  const k = new Kit(), C = '#a81722'; k.rbox(C, [3.4, 2.4, 2.2], 0.18, [0, 5.1, 0]).box(ORO, [3.5, 0.14, 2.3], [0, 4.1, 0]).box(ORO, [3.5, 0.14, 2.3], [0, 6.1, 0]).cyl(COBRE, [1.35, 0.5, 1.3], [0, 7.1, 0], undefined, 0, 18).tor(ORO, [1.35, 0.09], [0, 7.75, 0], [PI / 2, 0, 0], 0, 22);
  for (const s of [-1, 1]) { k.cyl(W, [0.55, 0.55, 0.08], [s * 0.95, 5.35, 1.12], [PI / 2, 0, 0], 0, 20).tor(ORO, [0.55, 0.07], [s * 0.95, 5.35, 1.16], undefined, 0, 20).box(ROJO, [0.05, 0.42, 0.03], [s * 0.95 + 0.1, 5.5, 1.19], [0, 0, -s * 0.6]).cyl(COBRE, [0.24, 0.24, 2.6], [s * 1.35, 7.2, -0.6]).cyl(ORO, [0.34, 0.26, 0.3], [s * 1.35, 8.6, -0.6]); for (const z of [-0.85, 0.85]) k.cyl(s > 0 === z > 0 ? VER : ROJO, [0.14, 0.16, 4], [s * 1.45, 2, z], undefined, 0, 10); }
  for (let i = 0; i < 7; i++) k.sph(LC[i % 5], 0.09, [-1.2 + i * 0.4, 4.45, 1.12], undefined, 1.3, 8); for (let i = 0; i < 9; i++) k.box(i % 2 ? W : ROJO, [1.3, 0.1, 0.42], [0, 3.9 - i * 0.28, 1.1 + i * 0.27], [0.8, 0, 0]); for (const s of [-1, 1]) k.box(ORO, [0.1, 0.35, 3.5], [s * 0.68, 2.85, 2.2], [0.8, 0, 0]); k.box('#1a0f0c', [1.2, 0.8, 0.06], [0, 4.15, 1.1]); return k;
}
export function colgante(k, x, y, z, techo, s, tipo) {
  k.tubo('#d8b98c', 0.012, [x, y, z], [x, techo, z], 0, 3); if (tipo) { k.sph(tipo, s, [x, y - s, z], undefined, 0, 14).cyl(ORO, [s * 0.2, s * 0.25, s * 0.25], [x, y + s * 0.05, z], undefined, 0, 8); return; }
  const a0 = rr(0, 3); for (let i = 0; i < 3; i++) k.box('#eaf4ff', [s * 2, s * 0.12, 0.04], [x, y - s, z], [0, a0, i * PI / 3], 0.12); for (let i = 0; i < 6; i++) { const a = i * PI / 3, X = Math.cos(a) * s * 0.65; for (const q of [-1, 1]) k.box('#eaf4ff', [s * 0.5, s * 0.09, 0.04], [x + (X + Math.cos(a + q * 0.8) * s * 0.2) * Math.cos(a0), y - s + (Math.sin(a) * 0.65 + Math.sin(a + q * 0.8) * 0.2) * s, z - (X + Math.cos(a + q * 0.8) * s * 0.2) * Math.sin(a0)], [0, a0, a + q * 0.8], 0.12); }
}
export function pendon(k, x, y, z, ry, c = '#a81d29', w = 1.5, h = 3.6) { const q = new Kit(), g = 0.02; q.tubo(ORO, 0.05, [-w / 2 - 0.2, 0, 0.1], [w / 2 + 0.2, 0, 0.1]).box(c, [w, h, g], [0, -h / 2, 0.08]).box(ORO, [w, 0.08, 0.04], [0, -h + 0.2, 0.09]); for (const s of [-1, 1]) q.box(ORO, [0.07, h, 0.04], [s * (w / 2 - 0.08), -h / 2, 0.09]).sph(ORO, 0.1, [s * (w / 2 + 0.22), 0, 0.1], undefined, 0, 8); for (let i = 0; i < 5; i++) q.aguja(c, [-w / 2 + (i + 0.5) * w / 5, -h, 0.08], [0, -1, 0], 0.35, w / 9, [0, 0, 1], 1); for (let i = 0; i < 3; i++) q.box(W, [w * 0.62, 0.07, 0.03], [0, -h * 0.42, 0.1], [0, 0, i * PI / 3]); q.sph(ORO, [0.12, 0.12, 0.04], [0, -h * 0.42, 0.11], undefined, 0, 10); k.put(q, [x, y, z], [0, ry, 0]); }
export function casita(k, x, y, z, ry, c, s = 1) {
  const q = new Kit(), w = 5, h = 2.8, d = 4.4; q.box(c, [w, h, d], [0, h / 2, 0]).cyl(c, [0.01, w * 0.5, 1.9], [0, h + 0.9, 0], [0, PI / 4, 0], 0, 4); for (const e of [-1, 1]) q.rbox('#e6f1ff', [3.7, 0.42, d + 1], 0.16, [e * 1.42, h + 0.95, 0], [0, 0, -e * 0.62]);
  q.box('#7a3a2e', [0.7, 1.7, 0.7], [1.4, h + 1.7, -0.6]).rbox('#e6f1ff', [0.9, 0.22, 0.9], 0.08, [1.4, h + 2.6, -0.6]).rbox('#5a2e18', [1, 1.9, 0.12], 0.05, [0, 0.95, d / 2 + 0.03]).sph(ORO, 0.07, [0.32, 0.95, d / 2 + 0.12]);
  for (const e of [-1.6, 1.6]) { q.box('#ffb850', [0.95, 1.05, 0.06], [e, 1.5, d / 2 + 0.03], undefined, 0.9).box(W, [0.08, 1.15, 0.1], [e, 1.5, d / 2 + 0.06]).box(W, [1.1, 0.08, 0.1], [e, 1.5, d / 2 + 0.06]).box(W, [1.15, 0.12, 0.2], [e, 0.95, d / 2 + 0.08]); q.box('#ffb850', [0.06, 1.05, 0.95], [Math.sign(e) * (w / 2 + 0.03), 1.5, 0], undefined, 0.9); }
  k.put(q, [x, y, z], [0, ry, 0], s); const C = Math.cos(ry) * s, S = Math.sin(ry) * s; for (let i = 0; i <= 10; i++) { const X = -2.7 + i * 0.54, Z = d / 2 + 0.5; bombilla(x + X * C + Z * S, y + (h + 1.7 - Math.abs(X) * 0.71) * s - 0.3, z - X * S + Z * C, LC[i % 5]); } halo(x + 2.6 * S, y + 1.5 * s, z + 2.6 * C, 4.5 * s, '#ff9d42', 0.4);
}
