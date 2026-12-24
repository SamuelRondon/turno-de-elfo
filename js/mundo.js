// La fábrica: edificio, decoración, estanterías, luz precalculada y choques.
import * as T from 'three';
import { Kit, matDin, conBrillo, matSuelo, REF, lienzo, azar } from './kit.js';
import { ALAS, COLORES, COL, TURNOS } from './datos.js';
import { kitJuguete, geoJuguete, regalo, COSAS } from './juguetes.js';
import { luces, halos, bombilla, halo, LC, PARES, BOLAS, guirnalda, corona, baston, arbol, cascanueces, geoEngranaje, tubo, casillero, candelabro, aplique, ventana, farol, maquina, colgante, pendon, casita, lazo, follaje } from './adornos.js';

export const NX = 16, WX = 44, ZZ = 32, HN = 13, HW = 7.5;
export const choques = [];
const choque = (x0, x1, y0, y1, z0, z1) => { const c = { x0, x1, y0, y1, z0, z1 }; choques.push(c); return c; };
const R = azar(2026), rr = (a, b) => a + R() * (b - a), el = a => a[R() * a.length | 0];
const PI = Math.PI, W = '#fff4e2', ROJO = '#c4212c', MAD = '#8a5230', MAD2 = '#5e3219', VER = '#17633a', ORO = '#f0b83a';
export const LUG = {
  correo: [3.2, 1.0, -20], mesa: [0, 0.95, 14], chimenea: [0, 0.6, -31], cocina: [-12, 1, -25], vestidor: [12.2, 0, -25], inicio: [8.2, -27],
  trineo: [0, 0, 25], arbol: [0, 0, 0], campana: [5.6, 1.75, 20.5], zanahorias: [-5.6, 0.75, 27.5], lenera: [4.4, 0.2, -29.6], bola: [-8.6, 1.0, -24.4],
};
function pilaRegalos(k, x, z, n, alto = 1, s = 1) {
  for (let i = 0; i < n; i++) { const [a, b] = el(PARES), w = rr(0.4, 0.85) * s, h = rr(0.3, 0.7) * s, r = alto > 1 ? rr(0, 0.9) : rr(0.2, 1.3), ang = rr(0, 6.28); Kit.bajo = true; const caja = regalo(a, b, w, h, w * rr(0.8, 1.2)); Kit.bajo = false; k.put(caja, [x + Math.cos(ang) * r * s, alto > 1 ? Math.max(0, (i / n) * alto - r * 0.5) : 0, z + Math.sin(ang) * r * s], [0, rr(0, 3), 0]); }
}
// Montaña de regalos: anillos apilados que se cierran hacia arriba. r = radio, p = pisos.
function montana(k, x, z, r, p, y0 = 0, nieve = false) {
  let y = y0; Kit.bajo = true;
  for (let q = 0; q < p; q++) {
    const h = rr(0.5, 0.72) * (1 - q * 0.07), R0 = r * (1 - q / p), n = R0 < 0.35 ? 1 : Math.max(3, Math.round(R0 * 6.283 / 0.82)), g = rr(0, 6);
    for (let i = 0; i < n; i++) { const [a, b] = el(PARES), w = Math.min(rr(0.56, 0.8), 0.85), e = h * (q === p - 1 || i % 3 ? 1 : 0.94), an = g + i / n * 6.283, d = n === 1 ? 0 : R0 * rr(0.9, 1.02), X = x + Math.cos(an) * d, Z = z + Math.sin(an) * d; k.put(regalo(a, b, w, e, w * rr(0.85, 1.1), q === p - 1 || i % 2 === 0), [X, y, Z], [0, -an + rr(-0.3, 0.3), 0]); if (nieve) k.sph('#f4faff', [w * 0.5, 0.1, w * 0.5], [X, y + e, Z], undefined, 0, 7); }
    if (R0 > 1.1) k.put(regalo(...el(PARES), R0 * 0.9, h, R0 * 0.9, false), [x, y, z], [0, g, 0]); // relleno del centro
    y += h;
  }
  Kit.bajo = false; for (let i = 0; i < 4; i++) { const a = rr(0, 6.283), [c, d] = el(PARES), w = rr(0.28, 0.45); Kit.bajo = true; k.put(regalo(c, d, w, w * 0.8, w), [x + Math.cos(a) * (r + 0.62), y0, z + Math.sin(a) * (r + 0.62)], [0, rr(0, 3), 0]); Kit.bajo = false; }
  const c = r + 0.35; choque(x - c, x + c, 0, Math.max(0.75, (y - y0) * 0.7), z - c, z + c);
}
function cajon(k, x, z, ala, n = 9) {
  const w = 1.5, h = 0.75; for (let i = 0; i < 3; i++) for (const s of [-1, 1]) k.box(i % 2 ? MAD : '#9c6238', [w, 0.21, 0.05], [x, 0.13 + i * 0.24, z + s * w / 2]).box(i % 2 ? MAD : '#9c6238', [0.05, 0.21, w], [x + s * w / 2, 0.13 + i * 0.24, z]);
  k.box(MAD2, [w, 0.05, w], [x, 0.35, z]); for (let i = 0; i < n; i++) { const j = el(ala.juguetes); k.put(kitJuguete(j, el(COLORES[j]), true), [x + rr(-0.5, 0.5), rr(0.38, 0.75), z + rr(-0.5, 0.5)], [rr(-0.9, 0.9), rr(0, 6), rr(-0.9, 0.9)]); }
  choque(x - w / 2, x + w / 2, 0, h + 0.2, z - w / 2, z + w / 2);
}
function mesa(k, x, z, w, d, h, c = MAD, tapa = '#b9773f') { k.box(tapa, [w, 0.1, d], [x, h - 0.05, z]).box(c, [w - 0.2, 0.12, d - 0.2], [x, h - 0.15, z]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(c, [0.07, 0.05, h - 0.1], [x + sx * (w / 2 - 0.15), (h - 0.1) / 2, z + sz * (d / 2 - 0.15)], undefined, 0, 8); choque(x - w / 2, x + w / 2, 0, h, z - d / 2, z + d / 2); }

// Cosas de taller repartidas por la nave. Sin azar, para no mover lo que ya estaba puesto.
const UTILES = {
  barril(k, x, z) { k.lat('#a8683a', [[0.3, 0], [0.38, 0.22], [0.4, 0.42], [0.38, 0.64], [0.31, 0.86], [0.27, 0.86], [0.27, 0.7]], [x, 0, z], undefined, 1, 18).cyl(MAD2, [0.27, 0.27, 0.02], [x, 0.7, z], undefined, 0, 16); for (const [y, r] of [[0.14, 0.365], [0.72, 0.365]]) k.tor(ORO, [r, 0.022], [x, y, z], [PI / 2, 0, 0], 0, 18); for (let i = 0; i < 7; i++) { const a = i * 2.4, X = x + Math.cos(a) * 0.15, Z = z + Math.sin(a) * 0.15; for (let q = 0; q < 6; q++) k.cyl(q % 2 ? '#d3202c' : W, [0.026, 0.026, 0.1], [X + Math.cos(a) * q * 0.018, 0.72 + q * 0.1, Z + Math.sin(a) * q * 0.018], undefined, 0, 6); k.tor(i % 2 ? '#d3202c' : W, [0.06, 0.026, PI], [X + Math.cos(a) * 0.17, 1.28, Z + Math.sin(a) * 0.17], [0, -a, 0], 0, 8); } return [0.42, 0.42, 0.9]; },
  saco(k, x, z) { k.lat('#b8874e', [[0.3, 0], [0.44, 0.14], [0.46, 0.36], [0.36, 0.62], [0.27, 0.74], [0.36, 0.9], [0.31, 0.88], [0.22, 0.74]], [x, 0, z], undefined, 1, 16).tor('#d3202c', [0.28, 0.03], [x, 0.74, z], [PI / 2, 0, 0], 0, 16); ['osito', 'pelota', 'robot'].forEach((j, i) => k.put(kitJuguete(j, COLORES[j][0], true), [x + Math.cos(i * 2.1) * 0.13, 0.76, z + Math.sin(i * 2.1) * 0.13], [0.3, i * 2.1, 0.2], 0.8)); return [0.45, 0.45, 0.95]; },
  carrito(k, x, z) { k.rbox(ROJO, [0.95, 0.12, 1.5], 0.04, [x, 0.42, z]); for (const s of [-1, 1]) { k.box(ROJO, [0.05, 0.26, 1.5], [x + s * 0.45, 0.58, z]).box(ROJO, [0.95, 0.26, 0.05], [x, 0.58, z + s * 0.73]); for (const e of [-1, 1]) k.cyl('#2b2320', [0.2, 0.2, 0.09], [x + s * 0.5, 0.2, z + e * 0.5], [0, 0, PI / 2], 0, 16).cyl(ORO, [0.08, 0.08, 0.1], [x + s * 0.5, 0.2, z + e * 0.5], [0, 0, PI / 2], 0, 10); } k.tubo('#2b2320', 0.025, [x, 0.42, z + 0.75], [x, 1.02, z + 1.15]).tubo('#2b2320', 0.03, [x - 0.18, 1.02, z + 1.15], [x + 0.18, 1.02, z + 1.15]); Kit.bajo = true; [[-0.2, -0.4, 0.42], [0.22, 0.0, 0.38], [-0.15, 0.38, 0.46]].forEach(([a, b, w], i) => k.put(regalo(...PARES[i % PARES.length], w, w, w), [x + a, 0.48, z + b], [0, i * 0.5, 0])); Kit.bajo = false; return [0.6, 1.1, 1.0]; },
  escalera(k, x, z) { for (const s of [-1, 1]) for (const e of [-1, 1]) k.tubo('#d9a35a', 0.035, [x + s * 0.32, 0, z + e * 0.5], [x + s * 0.22, 2.1, z + e * 0.05], 0, 6); for (let i = 1; i < 7; i++) { const u = i / 7; k.box('#e8b870', [0.6 - u * 0.2, 0.04, 0.12], [x, 2.1 * u, z - 0.5 + u * 0.45]); } k.box('#e8b870', [0.5, 0.05, 0.3], [x, 2.12, z]).cyl('#d3202c', [0.11, 0.09, 0.2], [x, 2.25, z], undefined, 0, 14).tubo(MAD, 0.015, [x + 0.03, 2.25, z], [x + 0.12, 2.55, z]); return [0.4, 0.58, 2.2]; },
  pintura(k, x, z) { [['#d3202c', 0, 0, 0], ['#2559c9', 0.34, 0.06, 0], ['#ffd34d', 0.12, 0.33, 0], ['#1f8a45', 0.15, 0.12, 0.3]].forEach(([c, a, b, y]) => k.cyl('#c9ccd4', [0.15, 0.15, 0.29], [x - 0.15 + a, y + 0.145, z - 0.12 + b], undefined, 0, 16).cyl(c, [0.135, 0.135, 0.01], [x - 0.15 + a, y + 0.293, z - 0.12 + b], undefined, 0, 14).cyl(c, [0.155, 0.155, 0.1], [x - 0.15 + a, y + 0.15, z - 0.12 + b], undefined, 0, 16)); return [0.36, 0.36, 0.6]; },
  duende(k, x, z) { k.cyl(MAD2, [0.38, 0.42, 0.1], [x, 0.05, z], undefined, 0, 20).lat('#d3202c', [[0.34, 0.1], [0.3, 0.7], [0.16, 1.15], [0.04, 1.42], [0, 1.44]], [x, 0, z], undefined, 1, 20).sph('#f0b48c', 0.09, [x, 0.72, z - 0.3], undefined, 0, 10).lat(W, [[0.02, 0.06], [0.2, 0.3], [0.24, 0.6], [0.16, 0.7]], [x, 0, z - 0.17], undefined, 1, 14).tor(W, [0.3, 0.05], [x, 0.72, z], [PI / 2, 0, 0], 0, 18).sph(ORO, 0.07, [x, 1.45, z]); return [0.4, 0.4, 1.5]; },
};
function repartir(kN, kS) {
  const L = [['barril', -7.3, -10.6], ['saco', 7.2, -14.6], ['pintura', 3.6, -11], ['carrito', 9.5, 34], ['escalera', -6.4, -29.4], ['barril', -9.4, 34], ['duende', 5.8, 34.5], ['saco', -3.2, -28.2], ['duende', 4.6, -14.0], ['barril', 10.6, -29.6], ['saco', 14.7, 20.6], ['barril', -14.9, 24], ['pintura', -3.4, 17.2], ['duende', 3.9, 28.4], ['saco', -7.6, 30], ['barril', 9.6, 30], ['escalera', -14.7, -17.4], ['pintura', 14.8, -17.6], ['carrito', 14.4, 27.6], ['saco', -14.6, 27.4], ['duende', 7.4, 21.6]], puestos = [];
  for (const [n, x, z] of L) { const k = z < 0 ? kN : kS, a = 0.45 + (n === 'carrito' ? 0.7 : 0.2); if (choques.some(c => c.y0 < 2 && x > c.x0 - a && x < c.x1 + a && z > c.z0 - a && z < c.z1 + a)) continue; const [w, d, h] = UTILES[n](k, x, z); choque(x - w, x + w, 0, h, z - d, z + d); puestos.push(n + ' ' + x + ',' + z); }
  return puestos;
}

export function crearMundo(escena) {
  const g = new T.Group(), agujas = []; escena.add(g);
  const tVeta = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(60,30,10,${R() * 0.07})`; x.fillRect(rr(-40, w), rr(0, h), rr(30, 160), rr(1, 3)); } });
  const tPiso = lienzo(1024, 1024, (x, w, h) => { const n = 8, a = h / n; for (let j = 0; j < n; j++) { let u = -rr(0, 300); while (u < w) { const L = rr(280, 460), v = 205 + R() * 50 | 0; x.fillStyle = `rgb(${v},${v - 5},${v - 12})`; x.fillRect(u, j * a, L, a); for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(70,30,5,${R() * 0.13})`; x.fillRect(u + rr(0, L * 0.7), j * a + rr(2, a - 4), rr(30, 140), rr(1, 3)); } x.fillStyle = 'rgba(35,14,4,.75)'; x.fillRect(u + L - 3, j * a, 3, a); u += L; } x.fillStyle = 'rgba(35,14,4,.7)'; x.fillRect(0, j * a, w, 3); } });
  const tPared = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 4; i++) { const v = 205 + R() * 40, y0 = i * 128; for (let y = 0; y < 128; y++) { const q = y / 127, l = (0.42 + 0.58 * Math.pow(Math.sin(Math.min(1, q * 1.02) * PI), 0.55)) * (1.1 - q * 0.22); x.fillStyle = `rgb(${v * l | 0},${v * l * 0.97 | 0},${v * l * 0.93 | 0})`; x.fillRect(0, y0 + y, w, 1); } for (let n = 0; n < 60; n++) { x.fillStyle = `rgba(${R() < 0.75 ? '60,25,5' : '255,235,200'},${R() * 0.13})`; x.fillRect(rr(-60, w), y0 + rr(8, 118), rr(40, 260), rr(1, 3.5)); } for (let n = 0; n < 2; n++) { const X = rr(20, w - 20), Y = y0 + rr(35, 95); for (let q = 4; q > 0; q--) { x.fillStyle = `rgba(55,22,6,${0.13})`; x.beginPath(); x.ellipse(X, Y, q * 4.5, q * 2.8, 0, 0, 7); x.fill(); } } } });
  const tTela = lienzo(512, 512, (x, w, h) => { x.fillStyle = '#c4c4c4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 128; i++) { x.fillStyle = `rgba(0,0,0,${0.03 + (i % 2) * 0.06})`; x.fillRect(0, i * 4, w, 2); } x.strokeStyle = x.fillStyle = '#fff'; x.lineWidth = 9; const copo = (X, Y, s) => { for (let i = 0; i < 6; i++) { x.save(); x.translate(X, Y); x.rotate(i * PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -s); x.moveTo(-s * 0.26, -s * 0.85); x.lineTo(0, -s * 0.58); x.lineTo(s * 0.26, -s * 0.85); x.moveTo(-s * 0.2, -s * 0.5); x.lineTo(0, -s * 0.3); x.lineTo(s * 0.2, -s * 0.5); x.stroke(); x.restore(); } }; copo(w / 2, h / 2, 118); x.lineWidth = 6; for (const X of [74, w - 74]) for (const Y of [0, h]) copo(X, Y, 46); for (const X of [18, w - 18]) for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(X - 12, i * 32 + 16); x.lineTo(X, i * 32 + 2); x.lineTo(X + 12, i * 32 + 16); x.lineTo(X, i * 32 + 30); x.fill(); } for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(w / 2 + [-150, 150][i % 2], [70, h - 70][i >> 1], 9, 0, 7); x.fill(); } });
  tPiso.anisotropy = tTela.anisotropy = 8; for (const t of [tVeta, tPiso, tPared, tTela]) t.wrapS = t.wrapT = T.RepeatWrapping;
  const M = { veta: conBrillo(new T.MeshBasicMaterial({ vertexColors: true, map: tVeta })), pared: new T.MeshBasicMaterial({ vertexColors: true, map: tPared }), nieve: conBrillo(new T.MeshBasicMaterial({ vertexColors: true })) };

  // ---------- focos ----------
  const cal = [1, 0.72, 0.42], F = (x, y, z, r, i, c = cal) => ({ p: [x, y, z], r, i, c });
  const focos = [F(0, 1.8, -28.6, 9, 4.2, [1, 0.46, 0.15]), F(0, 5, 35, 12, 1.1, [0.35, 0.55, 1]), F(0, 3.2, 14.6, 4.5, 1.9), F(-12, 3.2, -25.5, 4.5, 1.9), F(11, 3, -25, 4.5, 1.7), F(3.4, 3, -19.4, 3.6, 1.5)];
  for (let i = 0; i < 6; i++) { const a = i * 1.047; focos.push(F(Math.cos(a) * 5.4, 2.4, Math.sin(a) * 5.4, 3.6, 0.75, [1, 0.75, 0.4])); }
  const faroles = []; for (const z of [-22, -9, 9, 22]) for (const x of [-9, 9]) faroles.push([x, 6.6, z]);
  for (const [x, y, z] of faroles) focos.push(F(x, y, z, 5.6, 2.1));
  const candelabros = [[0, 9.2, -18], [0, 9.2, 12], [0, 9.2, 22]]; for (const [x, y, z] of candelabros) focos.push(F(x, y, z, 7.5, 2.1));
  const apliques = []; for (const s of [-1, 1]) for (const z of [-30, -15.4, -5.4, 5.4, 15.4, 30]) apliques.push([s * (NX - 0.32), 5, z, -s * PI / 2]); for (const x of [-14.6, -9, -4.3, 4.3, 9, 14.6]) apliques.push([x, 5, -ZZ + 0.02, 0]);
  for (const [x, y, z, ry] of apliques) focos.push(F(x + Math.sin(ry) * 0.6, y + 0.3, z + Math.cos(ry) * 0.6, 2.6, 2));
  for (const a of ALAS) { const c = new T.Color(a.color).lerp(new T.Color('#ffc070'), 0.75); for (const x of [20, 29, 38]) focos.push(F(a.lado * x, 5.3, a.z, 5.2, 2.1, [c.r, c.g, c.b])); }
  const amb = { abajo: [0.21, 0.13, 0.12], arriba: [0.3, 0.25, 0.3] };

  // ---------- pisos ----------
  const alfombras = []; // x0, x1, z0, z1, color, borde, a lo largo de x
  alfombras.push([-1.9, 1.9, -28.6, -7.4, '#c01c2a', ORO], [-1.9, 1.9, 7.4, 12, '#c01c2a', ORO], [-3.6, 3.6, 15.3, 19.4, '#1a6a3d', ORO, 1], [-9.2, -4, -28.2, -25.4, '#c01c2a', ORO, 1], [9.2, 12, -28.6, -21.4, '#1a6a3d', ORO]);
  for (const a of ALAS) alfombras.push([a.lado < 0 ? -40 : 7.6, a.lado < 0 ? -7.6 : 40, a.z - 1.1, a.z + 1.1, new T.Color(a.color).lerp(new T.Color('#5a1018'), 0.3), W, 1]);

  // ---------- paredes ----------
  const par = new Kit(), cP = '#d8965a', zoc = VER;
  const muroX = (x, s, z0, z1, y0, y1, c) => s > 0 ? par.quad(c, [x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1], 1) : par.quad(c, [x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], 1);
  const muroZ = (z, s, x0, x1, y0, y1, c) => s > 0 ? par.quad(c, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], 1) : par.quad(c, [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], 1);
  const tramos = [[-32, -25], [-17, -4], [4, 17], [25, 32]], AH = 5.6;
  for (const s of [-1, 1]) {
    const x = s * NX;
    for (const [a, b] of tramos) { muroX(x - s * 0.3, -s, a, b, 0, HN, cP); muroX(x + s * 0.3, s, a, b, 0, HW, cP); choque(x - 0.35, x + 0.35, 0, HN, a, b); }
    for (const a of ALAS.filter(q => q.lado === s)) {
      muroX(x - s * 0.3, -s, a.z - 4, a.z + 4, AH, HN, cP); muroX(x + s * 0.3, s, a.z - 4, a.z + 4, AH, HW, cP);
      const cl = new T.Color(a.color).lerp(new T.Color('#e8a862'), 0.68); muroX(s * WX, -s, a.z - 11, a.z + 11, 0, HW, cl);
      muroZ(a.z - 10.35 - (a.z < 0 ? 0.65 : 0), 1, Math.min(s * NX, s * WX), Math.max(s * NX, s * WX), 0, HW, cl); muroZ(a.z + 10.35 + (a.z > 0 ? 0.65 : 0), -1, Math.min(s * NX, s * WX), Math.max(s * NX, s * WX), 0, HW, cl);
    }
    for (const z of [-10.5, 10.5]) choque(Math.min(s * NX, s * WX), Math.max(s * NX, s * WX), 0, HW, z - 0.2, z + 0.2);
    choque(s * WX - 0.4, s * WX + 0.4, 0, HW, -ZZ, ZZ);
    muroZ(ZZ, -1, s < 0 ? -NX : 7, s < 0 ? -7 : NX, 0, HN, cP); choque(s < 0 ? -WX : 7, s < 0 ? -7 : WX, 0, HN, ZZ - 0.2, ZZ + 0.4);
  }
  muroZ(-ZZ, 1, -NX, NX, 0, HN + 6, cP); choque(-WX, WX, 0, HN, -ZZ - 0.4, -ZZ + 0.1); muroZ(ZZ, -1, -7, 7, 8, HN, cP);
  // techos
  const tec = '#8a4f2c';
  par.quad(tec, [-NX, HN, -ZZ], [0, HN + 6, -ZZ], [0, HN + 6, ZZ], [-NX, HN, ZZ], 1.6); par.quad(tec, [0, HN + 6, -ZZ], [NX, HN, -ZZ], [NX, HN, ZZ], [0, HN + 6, ZZ], 1.6);
  for (const s of [-1, 1]) par.quad('#a8683a', [Math.min(s * NX, s * WX), HW, -ZZ], [Math.max(s * NX, s * WX), HW, -ZZ], [Math.max(s * NX, s * WX), HW, ZZ], [Math.min(s * NX, s * WX), HW, ZZ], 1.6);
  par.quad(cP, [NX, HN, ZZ], [-NX, HN, ZZ], [0, HN + 6, ZZ], [0, HN + 6, ZZ], 3);

  // ---------- nave ----------
  Kit.red = 0.62;
  const nN = new Kit(), nS = new Kit(), K = z => z < 0 ? nN : nS;
  for (const s of [-1, 1]) for (const [a, b] of tramos) { const k = K(a); k.box(zoc, [0.16, 1.5, b - a], [s * (NX - 0.36), 0.75, (a + b) / 2]).box(ORO, [0.22, 0.09, b - a], [s * (NX - 0.36), 1.52, (a + b) / 2]).box(MAD2, [0.24, 0.22, b - a], [s * (NX - 0.36), 0.11, (a + b) / 2]); const n = Math.round((b - a) / 1.15); for (let i = 0; i < n; i++) { const z = a + (i + 0.5) * (b - a) / n; k.rbox('#1f7a45', [0.1, 0.86, 0.8], 0.05, [s * (NX - 0.45), 0.85, z]).box(ORO, [0.04, 0.05, 0.62], [s * (NX - 0.51), 1.18, z]); } }
  for (const s of [-1, 1]) { nN.box(zoc, [NX - 3.4, 1.5, 0.14], [s * (NX + 3.4) / 2, 0.75, -ZZ + 0.08]).box(ORO, [NX - 3.4, 0.09, 0.2], [s * (NX + 3.4) / 2, 1.52, -ZZ + 0.08]); guirnalda(nN, [s * 3.4, 6.1, -ZZ + 0.25], [s * 9.5, 6.1, -ZZ + 0.25], 0.8, 14); guirnalda(nN, [s * 9.5, 6.1, -ZZ + 0.25], [s * 15.5, 6.1, -ZZ + 0.25], 0.8, 14); }
  for (let z = -28; z <= 28; z += 8) { const k = K(z); for (const s of [-1, 1]) k.tubo(MAD2, 0.24, [s * (NX - 0.2), HN - 0.1, z], [0, HN + 5.7, z], 0, 6); k.box(MAD2, [NX * 2, 0.36, 0.3], [0, HN - 0.1, z]); if (Math.abs(z) > 6) for (const s of [-1, 1]) guirnalda(k, [s * (NX - 0.4), HN - 0.4, z], [0, HN - 0.2, z], 1.7, 18, true, 0.3, 11); for (const s of [-1, 1]) { const y0 = Math.abs(z) === 20 ? 9.6 : Math.abs(z) === 12 ? 4.6 : 0; k.box(MAD2, [0.5, HN - y0, 0.5], [s * (NX - 0.3), (HN + y0) / 2, z]); if (y0 < 9) k.box(ORO, [0.56, 0.12, 0.56], [s * (NX - 0.3), 5.7, z]); if (Math.abs(z) !== 4) k.box(MAD2, [0.4, 0.2, 0.4], [s * (NX - 0.3), y0 + 0.1, z]); k.tubo(MAD2, 0.14, [s * (NX - 0.4), HN - 2.6, z], [s * (NX - 2.8), HN - 0.2, z], 0, 6); } }
  for (const [x, y, z] of candelabros) candelabro(K(z), x, y, z, HN + 5.6, 1.7); for (const q of apliques) aplique(K(q[2]), ...q);
  for (let i = 0; i < 34; i++) { const x = (i % 2 ? 1 : -1) * rr(3.4, 10.5), z = -29 + i * 1.74; if (Math.hypot(x, z) < 5.5 || Math.abs(Math.abs(x) - 9) < 0.8) continue; colgante(K(z), x, rr(8.2, 10.6), z, HN + 5.8 - Math.abs(x) * 0.375, i % 3 ? rr(0.2, 0.36) : rr(0.4, 0.62), i % 3 ? el(BOLAS) : 0); }
  for (const [x, y, z] of faroles) farol(K(z), x, y, z, HN + 2.4, 1.6);
  for (const a of ALAS) { // arcos de bastón de caramelo
    const k = K(a.z), x = a.lado * NX;
    for (const s of [-1, 1]) { for (let i = 0; i < 14; i++) k.cyl(i % 2 ? W : a.color, [0.42, 0.42, 0.4], [x, 0.2 + i * 0.4, a.z + s * 4], undefined, 0, 16); k.sph(ORO, 0.52, [x, AH + 0.35, a.z + s * 4]); choque(x - 0.45, x + 0.45, 0, AH, a.z + s * 4 - 0.45, a.z + s * 4 + 0.45); }
    for (let i = 0; i < 18; i++) k.box(i % 2 ? W : a.color, [0.8, 0.5, 8 / 18], [x, AH + 0.1, a.z - 4 + (i + 0.5) * 8 / 18]);
    guirnalda(k, [x - a.lado * 0.5, AH + 0.2, a.z - 4], [x - a.lado * 0.5, AH + 0.2, a.z + 4], 0.7, 16, true, 0.26, 22); corona(k, [x - a.lado * 0.45, 11.2, a.z], 0.9, -a.lado * PI / 2); for (const s of [-1, 1]) { lazo(k, '#d3202c', [x - a.lado * 0.55, AH + 0.2, a.z + s * 4], 0.75, -a.lado * PI / 2); pendon(k, x - a.lado * 0.32, 11.6, a.z + s * 5.6, -a.lado * PI / 2, s > 0 ? '#a81d29' : '#17633a'); if (a.lado > 0 && a.z < 0 && s < 0) continue; const X = a.lado * 14.55, Z = a.z + s * 5.55; k.put(cascanueces(3.5, s > 0 ? '#c4212c' : '#2559c9'), [X, 0, Z], [0, -a.lado * PI / 2, 0]); choque(X - 0.5, X + 0.5, 0, 3.4, Z - 0.5, Z + 0.5); }
  }
  for (const s of [-1, 1]) for (const z of [-10.5, 10.5]) { ventana(K(z), [s * (NX - 0.32), 9, z], -s * PI / 2, 2.6, 3.8, { cortina: 1 }); K(z).put(casillero(5.4, 4.4, 6, 5, VER, Object.keys(COLORES)), [s * (NX - 0.75), 0, z], [0, -s * PI / 2, 0]); guirnalda(K(z), [s * (NX - 1.15), 4.7, z - 2.8], [s * (NX - 1.15), 4.7, z + 2.8], 0.3, 12); choque(Math.min(s * NX, s * (NX - 1.2)), Math.max(s * NX, s * (NX - 1.2)), 0, 4.4, z - 2.8, z + 2.8); tubo(K(z), [[s * (NX - 0.5), 1.6, z - 3.3], [s * (NX - 0.5), 6.4, z - 3.3], [s * (NX - 0.5), 6.4, z + 3.3], [s * (NX - 0.5), 12.4, z + 3.3]], 0.11); }
  for (const x of [-12, 12]) ventana(nN, [x, 9.6, -ZZ + 0.03], 0, 2.8, 4, { cortina: 1 }); for (const s of [-1, 1]) { K(1).put(maquina(), [s * 12.9, 0, 30.2], [0, PI, 0]); choque(s * 12.9 - 1.7, s * 12.9 + 1.7, 0, 5, 29.2, 31.8); }

  // chimenea (norte)
  Kit.bajo = true;
  for (let y = 0; y < 9; y++) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) nN.rbox(el(['#9c3b2e', '#a84636', '#8a3127', '#b25542']), [0.78, 0.4, 1.4], 0.05, [s * (2 + i * 0.8 - (y % 2) * 0.12), 0.21 + y * 0.42, -31.1]);
  nN.rbox(MAD2, [6.6, 0.4, 1.9], 0.08, [0, 4, -31]).box('#7d2f25', [4.4, 14, 0.9], [0, 11, -31.4]).box('#1a0f0c', [3.4, 3.8, 0.2], [0, 1.9, -31.8]).box('#5a5250', [5.4, 0.16, 2.6], [0, 0.08, -30.6]);
  for (let y = 0; y < 32; y++) for (let i = 0; i < 5; i++) nN.box(el(['#9c3b2e', '#a84636', '#8a3127', '#b25542', '#7c2b22']), [0.86, 0.35, 0.1], [-1.82 + i * 0.91 + (y % 2 ? 0.2 : -0.2) * (i === 0 || i === 4 ? 0 : 1), 4.45 + y * 0.4, -30.93]);
  for (const x of [-2.9, -2.3, 2.3, 2.9]) nN.cyl('#fff0d0', [0.09, 0.09, rr(0.4, 0.8)], [x, 4.5, -30.4], undefined, 0.15, 9).sph('#ffc04a', [0.05, 0.12, 0.05], [x, 5.02, -30.4], undefined, 2.2, 7), halo(x, 5.02, -30.3, 1, '#ffae4a', 0.5); halo(0, 1.6, -30.2, 7, '#ff6a1c', 0.5); for (const x of [-1.5, 1.5]) nN.put(cascanueces(1.15, x < 0 ? '#c4212c' : '#2559c9'), [x, 4.2, -30.6]);
  for (let i = 0; i < 4; i++) nN.cyl(MAD, [0.16, 0.16, 2.2], [0, 0.35 + (i > 2 ? 0.27 : 0), -31.3 + (i % 3) * 0.3], [0, 0, PI / 2], 0, 9); choque(-3.3, -1.55, 0, 4, -32, -30.3); choque(1.55, 3.3, 0, 4, -32, -30.3); choque(-1.6, 1.6, 0, 0.5, -32, -30.6);
  for (let i = 0; i < 6; i++) { const x = -2.6 + i * 1.04, c = i % 2 ? VER : ROJO; nN.cyl(c, [0.14, 0.14, 0.6], [x, 3.4, -30], undefined, 0, 9).sph(c, [0.14, 0.13, 0.24], [x, 3.08, -29.9]).tor(W, [0.14, 0.06], [x, 3.7, -30], [PI / 2, 0, 0], 0, 10); }
  guirnalda(nN, [-3.3, 4.2, -30], [0, 4.2, -30], 0.35, 14, true, 0.28, 28); guirnalda(nN, [0, 4.2, -30], [3.3, 4.2, -30], 0.35, 14, true, 0.28, 28); lazo(nN, '#d3202c', [0, 4.2, -29.8], 0.8); corona(nN, [0, 7.6, -30.75], 1.6, 0);
  Kit.bajo = false;
  // trono de Santa, leñera y calcetines
  nN.rbox('#a81d29', [2.4, 1, 2], 0.2, [-6.6, 0.9, -29]).rbox('#a81d29', [2.6, 4, 0.6], 0.25, [-6.6, 2.3, -30]).rbox(ORO, [2.8, 0.3, 0.8], 0.1, [-6.6, 4.3, -30]).rbox('#8c1621', [0.5, 1.7, 2], 0.18, [-7.9, 1.1, -29]).rbox('#8c1621', [0.5, 1.7, 2], 0.18, [-5.3, 1.1, -29]).sph(ORO, 0.3, [-6.6, 4.65, -30]).rbox('#c9303c', [1.7, 2.2, 0.3], 0.14, [-6.6, 2.9, -29.75]).rbox('#c9303c', [1.9, 0.35, 1.8], 0.15, [-6.6, 1.48, -28.95]).box(ORO, [2.44, 0.1, 0.06], [-6.6, 0.5, -27.98]); for (const x of [-7.9, -5.3]) nN.sph(ORO, 0.24, [x, 1.95, -28.15]).cyl(ORO, [0.14, 0.14, 4], [x, 2.2, -30]).sph(ORO, 0.22, [x, 4.35, -30]); for (let i = 0; i < 9; i++) nN.sph(ORO, 0.05, [-7.2 + (i % 3) * 0.6, 2.3 + (i / 3 | 0) * 0.6, -29.6], undefined, 0, 7); choque(-8.2, -5, 0, 4, -30.4, -28);
  Kit.bajo = true; for (let i = 0; i < 9; i++) nN.put(COSAS.tronco(), [4 + (i % 3) * 0.42, Math.floor(i / 3) * 0.19, -30.8], undefined, 1.25); Kit.bajo = false; nN.box(MAD2, [1.6, 0.08, 1], [4.4, 0.1, -29.6]); choque(3.6, 5.2, 0, 0.14, -30.1, -29.1); choque(3.6, 5.2, 0, 0.7, -31.4, -30.2);

  // correo
  mesa(nN, 3.2, -20, 3.4, 1.3, 1, MAD2, '#a8683a'); nN.rbox(ROJO, [0.9, 1.2, 0.7], 0.12, [1.9, 1.6, -17.4]).cyl(ROJO, [0.45, 0.45, 0.7], [1.9, 2.2, -17.4], [PI / 2, 0, 0], 0, 18).box('#2a1310', [0.6, 0.09, 0.05], [1.9, 1.85, -17.04]).cyl(MAD2, [0.14, 0.2, 1.1], [1.9, 0.5, -17.4]).box(ORO, [0.08, 0.6, 0.08], [2.45, 2.1, -17.4]); choque(1.4, 2.4, 0, 2.4, -17.8, -17);
  const sobre = (k, p, r) => k.box('#fbf2da', [0.34, 0.012, 0.23], p, r).box(ROJO, [0.05, 0.016, 0.05], p, r); for (let i = 0; i < 70; i++) { const a = rr(0, 6.28), d = Math.sqrt(R()) * 1.5; sobre(nN, [6.6 + Math.cos(a) * d, Math.max(0.03, (1.5 - d) * 0.62 * R() + 0.04), -18.2 + Math.sin(a) * d], [rr(-0.5, 0.5), rr(0, 3), rr(-0.5, 0.5)]); } for (let i = 0; i < 16; i++) sobre(nN, [rr(1.7, 2.3), 1.01 + i * 0.013, rr(-20.3, -20)], [0, rr(0, 3), 0]);
  nN.sph('#c9a36a', [1.2, 0.5, 1.2], [6.6, 0.1, -18.2]);

  // cocina
  mesa(nN, -12, -25, 4.4, 1.5, 0.95, W, '#e9c79b'); nN.rbox('#d8434b', [1.7, 1.9, 1.2], 0.08, [-14.7, 0.95, -28]).box('#ffb04a', [0.9, 0.5, 0.04], [-14.7, 0.9, -27.38], undefined, 0.9).box(W, [1.8, 0.08, 1.3], [-14.7, 1.93, -28]).cyl('#777', [0.18, 0.18, 6], [-14.7, 4.9, -28.2]); choque(-15.7, -13.8, 0, 2, -28.7, -27.3);
  for (let i = 0; i < 3; i++) nN.box(MAD, [3.4, 0.07, 0.5], [-11.4, 1.9 + i * 0.8, -31.5]); for (let i = 0; i < 18; i++) { const x = -12.9 + (i % 6) * 0.6, y = 1.94 + (i / 6 | 0) * 0.8; nN.cyl(el(['#dff0fa', '#ffd9e4', '#dff5d8']), [0.17, 0.17, 0.42], [x, y + 0.21, -31.5], undefined, 0, 10).cyl(el([ROJO, VER, ORO]), [0.18, 0.18, 0.08], [x, y + 0.45, -31.5], undefined, 0, 10); }
  nN.box(MAD, [3.4, 0.9, 0.9], [-11.4, 0.45, -31.3]).box(W, [3.5, 0.08, 1], [-11.4, 0.94, -31.3]); choque(-13.2, -9.6, 0, 1, -31.8, -30.8);
  nN.cyl(W, [0.42, 0.3, 0.05], [-12.9, 0.98, -25], undefined, 0, 18).cyl(W, [0.42, 0.3, 0.05], [-12, 0.98, -25.2], undefined, 0, 18); Kit.bajo = true; for (let i = 0; i < 9; i++) nN.put(COSAS.jengibre(), [-12 + rr(-0.22, 0.22), 1.005 + i * 0.012, -25.2 + rr(-0.2, 0.2)], [0, rr(0, 6), 0]);
  Kit.bajo = false;
  // casita de jengibre
  { const x = -10.4, z = -25.2, y = 0.95; nN.box('#b0683a', [0.6, 0.4, 0.5], [x, y + 0.2, z]).box(W, [0.5, 0.05, 0.66], [x - 0.17, y + 0.52, z], [0, 0, 0.75]).box(W, [0.5, 0.05, 0.66], [x + 0.17, y + 0.52, z], [0, 0, -0.75]).box('#ffd98a', [0.12, 0.12, 0.02], [x - 0.15, y + 0.25, z + 0.25], undefined, 0.8).box('#5a2e18', [0.13, 0.22, 0.02], [x + 0.12, y + 0.11, z + 0.25]); for (let i = 0; i < 9; i++) nN.sph(el([ROJO, VER, ORO]), 0.028, [x + rr(-0.3, 0.3), y + 0.57 - 0, z + rr(-0.3, 0.3)], undefined, 0, 6); }
  nN.rbox(MAD, [0.9, 0.8, 0.9], 0.05, [-8.6, 0.4, -24.4]).box(ORO, [0.95, 0.06, 0.95], [-8.6, 0.82, -24.4]); choque(-9.1, -8.1, 0, 0.85, -24.9, -23.9);

  // vestidor: el "espejo" es un hueco con el reflejo del jugador detrás
  { const x = 12.2, z = -25; nN.box(MAD2, [0.4, 3.4, 0.35], [x, 1.7, z - 1.35]).box(MAD2, [0.4, 3.4, 0.35], [x, 1.7, z + 1.35]).box(MAD2, [0.4, 0.4, 3], [x, 3.4, z]).box(ORO, [0.44, 0.12, 2.4], [x, 3.15, z]).box(MAD2, [3.6, 3.6, 0.12], [x + 1.8, 1.8, z - 1.56]).box(MAD2, [3.6, 3.6, 0.12], [x + 1.8, 1.8, z + 1.56]).box(MAD2, [3.6, 0.12, 3.2], [x + 1.8, 3.62, z]).box('#8fb3cf', [0.05, 3.6, 3], [x + 3.05, 1.75, z], undefined, 0.35).box('#bcd6e6', [3.3, 0.03, 3], [x + 1.6, 3.52, z], undefined, 0.1).box('#bcd6e6', [3.3, 0.02, 3], [x + 1.7, 0.05, z], undefined, 0.2).box('#9cbdd4', [3.3, 3.4, 0.03], [x + 1.7, 1.7, z - 1.48], undefined, 0.25).box('#9cbdd4', [3.3, 3.4, 0.03], [x + 1.7, 1.7, z + 1.48], undefined, 0.25); choque(x - 0.2, x + 3.8, 0, 3.6, z - 1.7, z + 1.7);
    nN.tubo(ORO, 0.04, [9.6, 1.9, -30.6], [13.6, 1.9, -30.6]).tubo(ORO, 0.04, [9.6, 0, -30.6], [9.6, 1.9, -30.6]).tubo(ORO, 0.04, [13.6, 0, -30.6], [13.6, 1.9, -30.6]); choque(9.5, 13.7, 0, 1.8, -31, -30.4);
    nN.rbox(MAD, [1.1, 0.95, 0.8], 0.05, [8.2, 0.475, -30.4]).box(ORO, [1.15, 0.05, 0.85], [8.2, 0.96, -30.4]); choque(7.6, 8.8, 0, 0.97, -30.9, -29.9); corona(nN, [x - 0.3, 3.5, z], 0.4, -PI / 2); }

  // árbol gigante
  { const h = 12.5; nN.cyl(MAD2, [0.6, 0.8, 1.6], [0, 0.8, 0]); arbol(nN, 0, 1.3, 0, h - 0.6, 4.4, 1150, { m: 7 });
    const rad = y => 4.5 * Math.pow(Math.max(0, 1 - (y - 1.3) / (h - 0.6)), 0.92) + 0.12; for (let i = 0; i < 210; i++) { const t = Math.pow((i + 0.5) / 210, 1.45), y = 1.5 + t * 10.4, a = i * 2.39996 + 0.5, q = rad(y) * 1.0, s = rr(0.15, 0.27) * (1 - t * 0.45); nN.sph(el(BOLAS), s, [Math.cos(a) * q, y, Math.sin(a) * q], undefined, 0, 11).cyl(ORO, [s * 0.25, s * 0.25, s * 0.3], [Math.cos(a) * q, y + s, Math.sin(a) * q], undefined, 0, 6); } for (let i = 0; i < 420; i++) { const t = Math.pow((i + 0.5) / 420, 1.4), y = 1.4 + t * 11, a = i * 2.39996 * 1.7, q = rad(y) * 1.02; bombilla(Math.cos(a) * q, y, Math.sin(a) * q, i % 3 ? '#ffcf70' : LC[i % 5]); }
    let p = null; for (let i = 0; i <= 230; i++) { const t = i / 230, y = 1.9 + t * 10.2, a = t * 7 * 6.283, q = rad(y) * 1.03, b = [Math.cos(a) * q, y + Math.sin(i * 0.9) * 0.05, Math.sin(a) * q]; if (p) nN.quad(ORO, [p[0], p[1] - 0.11, p[2]], [p[0], p[1] + 0.11, p[2]], [b[0], b[1] + 0.11, b[2]], [b[0], b[1] - 0.11, b[2]], 9); p = b; } for (let i = 0; i < 26; i++) { const t = Math.pow((i + 0.5) / 26, 1.3), y = 2 + t * 9, a = i * 2.4 + 1.1, q = rad(y) * 1.05; if (i % 2) lazo(nN, '#d3202c', [Math.cos(a) * q, y, Math.sin(a) * q], 0.42, PI / 2 - a); else { const X = Math.cos(a) * q, Z = Math.sin(a) * q; for (let j = 0; j < 6; j++) nN.cyl(j % 2 ? ROJO : W, [0.05, 0.05, 0.1], [X, y - 0.3 + j * 0.1, Z], undefined, 0, 7); nN.tor(ROJO, [0.12, 0.05, PI], [X + 0.12, y + 0.24, Z], undefined, 0, 8); } } halo(0, h + 0.75, 0, 5, '#ffc04a', 0.5); halo(0, 5, 0, 13, '#ff9a3a', 0.13);
    const est = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? 0.42 : 1; est[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const eg = new T.ExtrudeGeometry(est, { depth: 0.25, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 1 }); nN.raw(eg, '#ffc83d', new T.Matrix4().makeTranslation(0, h + 0.75, -0.12), 1.4); choque(-3.2, 3.2, 0, 3, -3.2, 3.2);
    for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283 * 2, r = rr(3.2, 4.7), c = el([['#d3202c', '#ffd34d'], ['#1f8a45', '#fff'], ['#2559c9', '#fff'], ['#f7f0e2', '#d3202c'], ['#8a43cf', '#ffd34d']]), w = rr(0.5, 1.1); Kit.bajo = true; const kr = regalo(c[0], c[1], w, w * rr(0.6, 1.1), w); Kit.bajo = false; K(Math.sin(a)).put(kr, [Math.cos(a) * r, 0, Math.sin(a) * r], [0, rr(0, 3), 0]); } }
  // vía del tren alrededor del árbol
  for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283; K(Math.sin(a) || 1).box(MAD2, [0.95, 0.04, 0.2], [Math.cos(a) * 6, 0.035, Math.sin(a) * 6], [0, -a, 0]); } for (const r of [5.75, 6.25]) nS.tor('#b9bcc6', [r, 0.03], [0, 0.08, 0], [PI / 2, 0, 0], 0, 64);

  // mesa de envolver
  mesa(nS, 0, 14, 7.6, 1.7, 0.95, VER, '#d29a5e'); nS.box(ROJO, [6.4, 0.03, 0.8], [0, 0.96, 13.75]); for (let i = 0; i < 16; i++) nS.box(W, [0.08, 0.035, 0.8], [-3 + i * 0.4, 0.961, 13.75]);
  nS.tubo(MAD2, 0.07, [-3.7, 0.9, 14.75], [-3.7, 3.2, 14.75]).tubo(MAD2, 0.07, [3.7, 0.9, 14.75], [3.7, 3.2, 14.75]); guirnalda(nS, [-3.7, 3.15, 14.75], [3.7, 3.15, 14.75], 0.25, 14);
  // mesas de elfos en la nave
  for (const [x, z] of [[-10.6, 14], [-11, -9.6], [11, -9.6]]) { const k = K(z); mesa(k, x, z, 3, 1.3, 0.9); for (let i = 0; i < 5; i++) { const a = el(ALAS), j = el(a.juguetes); k.put(kitJuguete(j, el(COLORES[j]), true), [x - 1.1 + i * 0.55, 0.9, z + rr(-0.3, 0.1)], [0, rr(0, 6), 0], 0.8); } }
  for (const [x, z, n, h] of [[-12.9, 27.4, 30, 1.5], [12.9, 27.4, 30, 1.5], [-13.3, 12.6, 9, 1], [-13.2, -8.4, 8, 1], [13.2, -12.7, 8, 1], [-9, -30.2, 5, 1]]) { pilaRegalos(K(z), x, z, n, h, 1); choque(x - 1.1, x + 1.1, 0, h * 0.6, z - 1.1, z + 1.1); }
  for (const [x, z, r, p] of [[-12, -13.4, 1.2, 4], [6.2, -8.4, 1.2, 3], [-3.7, 9.2, 0.8, 3], [5.6, 9.4, 1.5, 4], [6.1, 17, 1.1, 3], [-12.4, 5.2, 1.3, 4], [12.4, -5.4, 1.3, 4], [-12.4, -5.2, 1.1, 3], [12.2, 18.6, 1.2, 3], [-12.2, 18.6, 1.2, 3], [6.8, 28.6, 1, 3], [-9.4, 26.2, 1.1, 3], [-12.6, -17.6, 1, 3], [12.6, -17.6, 1.1, 3]]) montana(K(z), x, z, r, p);
  for (const x of [-7.4, 7.4]) { baston(nS, x, 30.5, 4.2, 0.22, x < 0 ? 0 : PI); choque(x - 0.3, x + 0.3, 0, 4, 30.2, 30.8); } for (const [x, z] of [[-2.2, -9], [2.2, -9], [-2.2, 9], [2.2, 9], [-2.2, -26], [2.2, -26]]) baston(K(z), x, z, 1.3, 0.07, x < 0 ? PI : 0);
  // campana del muelle y caja de zanahorias
  nS.tubo(MAD2, 0.09, [5.6, 0, 20.5], [5.6, 2.7, 20.5]).tubo(MAD2, 0.07, [5.6, 2.6, 20.5], [4.8, 2.6, 20.5]).cyl(ROJO, [0.35, 0.45, 0.15], [5.6, 0.08, 20.5]); choque(5.4, 5.8, 0, 2.6, 20.3, 20.7);
  nS.box(MAD, [1.1, 0.7, 0.8], [-5.6, 0.35, 27.5]).box('#4b2a17', [1, 0.04, 0.7], [-5.6, 0.71, 27.5]); Kit.bajo = true; for (let i = 0; i < 12; i++) nS.put(COSAS.zanahoria(), [-5.6 + rr(-0.38, 0.38), 0.7, 27.5 + rr(-0.2, 0.1)], [rr(-0.2, 0.2), rr(0, 6), 0]); Kit.bajo = false; choque(-6.2, -5, 0, 0.74, 27.1, 27.9);
  // cintas transportadoras altas
  for (const s of [-1, 1]) for (const k0 of [-1, 1]) { const k = K(k0), z = k0 * 15; k.box('#3a3f4c', [0.95, 0.12, 30], [s * 12.6, 5.9, z]).box(ORO, [0.1, 0.06, 30], [s * 12.6 - 0.5, 6.12, z]).box(ORO, [0.1, 0.06, 30], [s * 12.6 + 0.5, 6.12, z]).box(ROJO, [0.08, 0.28, 30], [s * 12.6 - 0.5, 5.95, z]).box(ROJO, [0.08, 0.28, 30], [s * 12.6 + 0.5, 5.95, z]); for (let q = 3; q < 30; q += 6) k.tubo('#2b2320', 0.035, [s * 12.6 - 0.5, 6, k0 * q], [s * 12.6 - 0.5, HN + 0.8, k0 * q], 0, 5); }

  // ---------- alas ----------
  const estantes = new Map(), alasK = [], finos = [];
  for (const a of ALAS) {
    const k = new Kit(), kf = new Kit(), s = a.lado, X = u => s * u; alasK.push(k); finos.push(kf); // kf: detalle que solo se dibuja de cerca
    k.box(a.color, [0.2, 1, 20.6], [X(WX - 0.12), 0.5, a.z]).box(W, [0.24, 0.1, 20.6], [X(WX - 0.12), 1.02, a.z]); for (let i = 0; i < 6; i++) k.box(MAD2, [0.3, 0.35, 20.8], [X(18 + i * 5), HW - 0.15, a.z]);
    const hueco = (j, c, x, y, z, ry) => { const id = j + '|' + c; if (!estantes.has(id)) estantes.set(id, { j, c, sitios: [] }); estantes.get(id).sitios.push({ x, y, z, ry, ok: true, t: 0 }); };
    // tres muebles al fondo y tres en la pared norte del ala
    a.juguetes.forEach((j, n) => {
      const cs = COLORES[j], z = a.z + (n - 1) * 5.4, x = X(43);
      k.box(MAD, [1.1, 0.1, 4.2], [x, 0.62, z]).box(MAD, [1.1, 0.1, 4.2], [x, 1.42, z]).box(MAD, [1.1, 0.1, 4.2], [x, 2.35, z]).box(a.color, [1.15, 0.55, 4.3], [x, 0.28, z]); for (const q of [-2.1, 2.1]) k.box(W, [1.15, 2.5, 0.12], [x, 1.25, z + q]); choque(Math.min(x - 0.55, x + 0.55), Math.max(x - 0.55, x + 0.55), 0, 0.67, z - 2.15, z + 2.15); choque(X(43.3) - 0.3, X(43.3) + 0.3, 0, 2.4, z - 2.15, z + 2.15);
      cs.forEach((c, m) => { for (const y of [0.67, 1.47]) hueco(j, c, X(42.8), y, z + (m - 1) * 1.3, -s * PI / 2); }); for (let q = 0; q < 4; q++) kf.put(kitJuguete(j, cs[q % 3], true), [X(43), 2.4, z - 1.5 + q], [0, -s * PI / 2 + rr(-0.4, 0.4), 0]);
      const x2 = X(22 + n * 7.2), z2 = a.z - 9.2; k.box(MAD, [4.2, 0.1, 1.1], [x2, 0.62, z2]).box(MAD, [4.2, 0.1, 1.1], [x2, 1.42, z2]).box(a.color, [4.3, 0.55, 1.15], [x2, 0.28, z2]); for (const q of [-2.1, 2.1]) k.box(W, [0.12, 1.7, 1.15], [x2 + q, 0.85, z2]); choque(x2 - 2.15, x2 + 2.15, 0, 0.67, z2 - 0.6, z2 + 0.6);
      cs.forEach((c, m) => { for (const y of [0.67, 1.47]) hueco(j, c, x2 + (m - 1) * 1.3, y, z2 + 0.1, 0); });
    });
    // juguete gigante, mesas de elfos y cajones
    const [gj, gc, gs] = a.gigante, gx = X(30); k.cyl(a.color, [3, 3.2, 0.35], [gx, 0.175, a.z + 4.6], undefined, 0, 28).cyl(W, [2.7, 2.7, 0.06], [gx, 0.38, a.z + 4.6], undefined, 0, 28); k.put(kitJuguete(gj, gc), [gx, 0.4, a.z + 4.6], [0, Math.atan2(-s, -0.7), 0], gs); choque(gx - 2.4, gx + 2.4, 0, 3, a.z + 2.4, a.z + 6.9);
    for (const x of [22.5, 37]) { mesa(k, X(x), a.z + 7.4, 3, 1.3, 0.9); for (let i = 0; i < 4; i++) { const j = el(a.juguetes); kf.put(kitJuguete(j, el(COLORES[j]), true), [X(x) - 1 + i * 0.66, 0.9, a.z + 7.6], [0, rr(0, 6), 0], 0.8); } }
    cajon(kf, X(18.6), a.z - 6.6, a); cajon(kf, X(40.6), a.z + 9, a, 8); cajon(kf, X(28), a.z - 3.6, a, 8); for (const [x, z, r, p] of [[24.3, 3.6, 1.1, 3], [36, 4.2, 1.1, 3], [18.8, -3.2, 0.95, 3], [23.8, -4.4, 0.8, 2]]) montana(kf, X(x), a.z + z, r, p); pilaRegalos(kf, X(18.4), a.z + 8.6, 6, 1); choque(X(18.4) - 1, X(18.4) + 1, 0, 0.6, a.z + 7.6, a.z + 9.6);
    for (const x of [20, 29, 38]) farol(k, X(x), 5.3, a.z, HW, 1.2); for (const x of [20, 28, 36]) guirnalda(kf, [X(x), HW - 0.4, a.z - 10.2], [X(x), HW - 0.4, a.z + 10.2], 1, 22, true, 0.26, 12); for (const z of [-8.1, 8.1]) ventana(k, [X(WX - 0.05), 5.1, a.z + z], -s * PI / 2, 1.7, 2.4, { cortina: 1 }); { const zf = a.z + 10.3 + (a.z > 0 ? 0.65 : 0) - 0.45; for (const x of [23, 37]) { kf.put(casillero(6, 3, 7, 3, a.color, a.juguetes, 0.35), [X(x), 2.35, zf], [0, PI, 0]); guirnalda(kf, [X(x) - 3.1, 5.6, zf - 0.45], [X(x) + 3.1, 5.6, zf - 0.45], 0.3, 12); } const zn = a.z - 10.3 - (a.z < 0 ? 0.65 : 0) + 0.05; for (const x of [25.6, 32.8]) { ventana(k, [X(x), 4.6, zn], 0, 1.7, 2.4, { cortina: 1 }); } for (const x of [18.6, 40]) corona(kf, [X(x), 4.6, zn + 0.1], 0.65, 0); for (const x of [18, 23, 28, 33, 38]) for (const z of [zn + 0.15]) k.box(MAD2, [0.3, HW, 0.3], [X(x), HW / 2, z]); for (let i = 0; i < 9; i++) colgante(kf, X(19 + i * 2.6), rr(5.6, 6.4), a.z + (i % 2 ? 1 : -1) * rr(1.6, 4), HW, i % 3 ? 0.18 : 0.32, i % 3 ? el(BOLAS) : 0); } corona(kf, [X(WX - 0.1), 4.9, a.z], 0.8, -s * PI / 2);
    if (a.id === 'aviones') for (const [x, z, r] of [[24, -4, 0.5], [35, -6, 2], [38, 3, -0.8]]) { k.put(kitJuguete('avion', el(['rojo', 'azul', 'amarillo']), true), [X(x), 4, a.z + z], [0.1, r, 0.2], 4); k.tubo('#333', 0.012, [X(x), 4.8, a.z + z], [X(x), HW, a.z + z], 0, 4); }
    if (a.id === 'juegos') for (let i = 0; i < 9; i++) k.put(kitJuguete('pelota', el(['rojo', 'azul', 'verde']), true), [X(rr(33, 39)), 0, a.z + rr(-5, 1)], [rr(0, 3), rr(0, 3), 0], rr(1, 2.4));
    if (a.id === 'peluches') for (let i = 0; i < 12; i++) k.put(kitJuguete(el(a.juguetes), el(['rojo', 'azul', 'verde']), true), [X(35 + (i % 4)), 0, a.z - 4 + (i / 4 | 0) * 1.1], [0, rr(-0.4, 0.4), 0], 1.7);
    if (a.id === 'munecas') for (const [x, z] of [[36, -4], [38, 0]]) k.put(kitJuguete('unicornio', el(['rosa', 'azul', 'morado']), true), [X(x), 0, a.z + z], [0, rr(-1, 1), 0], 4);
    if (a.id === 'musica') { k.put(kitJuguete('guitarra', 'rojo', true), [X(37), 0, a.z - 3], [0, 0.3, 0.12], 5); k.put(kitJuguete('trompeta', 'dorado', true), [X(35), 4.2, a.z + 1], [0, 0.6, 0], 5); k.tubo('#333', 0.012, [X(35), 5, a.z + 1], [X(35), HW, a.z + 1], 0, 4); }
    if (a.id === 'vehiculos') for (const [j, x, z, r] of [['carro', 36, -4, 0.7], ['carro', 39, 0, -0.6], ['tren', 34, -1, 2]]) k.put(kitJuguete(j, el(COLORES[j]), true), [X(x), 0, a.z + z], [0, r, 0], 3);
  }

  // ---------- exterior ----------
  const fCasas = [], ext = new Kit(), alt = (x, z) => { const d = Math.max(0, Math.hypot(x * 0.8, z - 45) - 26); return Math.min(16, d * d * 0.012) * (0.75 + 0.25 * Math.sin(x * 0.11 + z * 0.07)); };
  { const base = ext.verts, n = 56; const c = new T.Color('#c4d8f7'); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = -90 + i / n * 180, z = 31.9 + j / n * 118, h = alt(x, z) - 0.02, hx = alt(x + 1, z) - h - 0.02, hz = alt(x, z + 1) - h - 0.02, L = Math.hypot(hx, 1, hz); ext.pos.push(x, h, z); ext.nor.push(-hx / L, 1 / L, -hz / L); ext.col.push(c.r, c.g, c.b); ext.luz.push(0); ext.bri.push(0); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = base + j * (n + 1) + i; ext.idx.push(o, o + n + 1, o + 1, o + 1, o + n + 1, o + n + 2); } }
  for (let i = 0; i < 80; i++) { const x = rr(-70, 70), z = rr(42, 125); if (Math.abs(x) < 14 && z < 100 || Math.abs(x) < 7) continue; const hh = rr(4.5, 10); arbol(ext, x, alt(x, z) - 0.1, z, hh, hh * 0.27, 34, { nieve: 1, m: 4, g: 1.45 }); if (i % 5 === 0) for (let j = 0; j < 26; j++) { const t = (j + 0.5) / 26, a = j * 2.4, q = hh * 0.28 * (1 - t); bombilla(x + Math.cos(a) * q, alt(x, z) + t * hh, z + Math.sin(a) * q, LC[j % 5]); } }
  for (const [x, z, r, c, e] of [[-24, 55, 0.7, '#b8473d', 1], [25, 52, -0.8, '#3f7f6c', 1], [-37, 68, 0.9, '#c98b3a', 1.15], [36, 66, -0.9, '#a03a4c', 1.1], [-19, 80, 0.35, '#5d7fae', 1.1], [21, 84, -0.3, '#b8473d', 1.2], [-50, 52, 1.2, '#3f7f6c', 1.1], [49, 50, -1.2, '#c98b3a', 1.1], [-33, 98, 0.4, '#8d5c9e', 1.2], [37, 102, -0.4, '#3f7f6c', 1.2]]) { casita(ext, x, alt(x, z) - 0.1, z, r + PI, c, e); fCasas.push(F(x - Math.sin(r) * 4.5, alt(x, z) + 1.8, z - Math.cos(r) * 4.5, 4, 1.8, [1, 0.6, 0.25])); }
  // fachada
  const fac = (a, b, c, d) => ext.quad('#a8382f', a, b, c, d, 2.5), zf = ZZ + 0.35; fac([-WX, 0, zf], [-7, 0, zf], [-7, HW, zf], [-WX, HW, zf]); fac([7, 0, zf], [WX, 0, zf], [WX, HW, zf], [7, HW, zf]); fac([-NX, HW, zf], [-7, HW, zf], [-7, HN, zf], [-NX, HN, zf]); fac([7, HW, zf], [NX, HW, zf], [NX, HN, zf], [7, HN, zf]); fac([-7, 8, zf], [7, 8, zf], [7, HN, zf], [-7, HN, zf]); fac([-NX, HN, zf], [NX, HN, zf], [0, HN + 6, zf], [0, HN + 6, zf]);
  for (const s of [-1, 1]) { ext.box(W, [0.6, 8, 1], [s * 7.2, 4, ZZ + 0.1]).tubo('#eef6ff', 0.4, [s * NX, HN + 0.1, zf], [0, HN + 6.2, zf]).box('#eef6ff', [WX - NX, 0.6, 1.4], [s * (WX + NX) / 2, HW + 0.4, zf + 0.55]); for (const x of [20, 28, 36]) ventana(ext, [s * x, 3.6, zf], 0, 2.6, 2.8, { calida: 1, nieve: 1 }), corona(ext, [s * (x + 4), 3.8, zf + 0.1], 0.7, 0), fCasas.push(F(s * x, 3, zf + 2.2, 3.6, 1.5)); for (let x = 9; x < 43; x += 4) guirnalda(ext, [s * x, 6.9, zf + 0.2], [s * (x + 4), 6.9, zf + 0.2], 0.6, 8); for (let x = NX; x < WX; x += 0.42) ext.aguja('#dcebff', [s * x, HW - 0.02, zf + 0.6], [0, -1, 0], rr(0.2, 0.75), 0.06); for (let i = 0; i < 40; i++) { const t = i / 40; ext.aguja('#dcebff', [s * NX * (1 - t), HN - 0.2 + 6 * t, zf + 0.35], [0, -1, 0], rr(0.2, 0.7), 0.06); if (i % 2) bombilla(s * NX * (1 - t), HN - 0.35 + 6 * t, zf + 0.5, LC[(i >> 1) % 5]); } ext.box(W, [0.4, HW, 0.25], [s * (WX - 0.2), HW / 2, zf]).box(W, [0.4, HN, 0.25], [s * (NX - 0.2), HN / 2, zf]).box(W, [WX - 7, 0.25, 0.25], [s * (WX + 7) / 2, 1.1, zf]); ext.put(cascanueces(4.2, s > 0 ? '#c4212c' : '#2559c9'), [s * 9.4, 0, zf + 1]); choque(s * 9.4 - 0.7, s * 9.4 + 0.7, 0, 4, zf + 0.4, zf + 1.6); for (let i = 0; i < 24; i++) bombilla(s * 7.2, 0.4 + i * 0.32, ZZ + 0.65, i % 2 ? '#ff4a4a' : '#ffdf8a'); } ext.box(W, [15, 0.6, 1], [0, 8.2, ZZ + 0.1]); corona(ext, [0, 14.1, zf + 0.25], 2, 0); guirnalda(ext, [-7.4, 8.3, zf + 0.7], [0, 8.3, zf + 0.7], 0.5, 18, true, 0.3, 18); guirnalda(ext, [0, 8.3, zf + 0.7], [7.4, 8.3, zf + 0.7], 0.5, 18, true, 0.3, 18); for (let i = 0; i < 30; i++) bombilla(-7.2 + i * 0.5, 8.65, ZZ + 0.65, LC[i % 5]);
  for (const x of [-7, 7]) for (const z of [36, 42, 48]) { ext.tubo('#2b2320', 0.07, [x, 0, z], [x, 2.8, z]).cyl('#ffd98a', [0.22, 0.16, 0.5], [x, 3, z], undefined, 1.2, 8).cyl('#2b2320', [0.04, 0.32, 0.2], [x, 3.35, z], undefined, 0, 8).sph('#f4faff', [0.3, 0.12, 0.3], [x, 3.46, z]); halo(x, 3, z, 2, '#ffa648', 0.35); choque(x - 0.1, x + 0.1, 0, 2.8, z - 0.1, z + 0.1); }
  { const x = 10, z = 38; ext.sph('#f4faff', 1, [x, 0.8, z]).sph('#f4faff', 0.72, [x, 2.1, z]).sph('#f4faff', 0.5, [x, 3.05, z]).cyl(COL.naranja, [0.01, 0.09, 0.5], [x - 0.35, 3.05, z - 0.55], [-PI / 2, 0.6, 0], 0, 8).cyl('#22242c', [0.36, 0.36, 0.5], [x, 3.65, z]).cyl('#22242c', [0.58, 0.58, 0.06], [x, 3.42, z]).tor(ROJO, [0.45, 0.12], [x, 2.65, z], [PI / 2, 0, 0]); for (const [a, b] of [[-0.35, 3.2], [-0.05, 3.2]]) ext.sph('#22242c', 0.06, [x + a, b, z - 0.42 + (a < -0.2 ? 0.08 : -0.05)]); choque(x - 1, x + 1, 0, 3, z - 1, z + 1); }
  for (const [x, z, r, p] of [[-10.6, 42, 1.4, 4], [10.8, 44.6, 1.4, 4], [-4.6, 47, 1.1, 3], [4.8, 50.5, 1.2, 3], [-11.4, 50, 1.1, 3]]) montana(ext, x, z, r, p, 0, true);
  choque(-15, -14, 0, 3, ZZ, 56); choque(14, 15, 0, 3, ZZ, 56); choque(-15, 15, 0, 3, 55, 56);
  // poste POLO NORTE
  ext.cyl(W, [0.13, 0.13, 3.2], [-9.5, 1.6, 36]); for (let i = 0; i < 5; i++) ext.cyl(ROJO, [0.14, 0.14, 0.3], [-9.5, 0.3 + i * 0.62, 36]); ext.sph(ROJO, 0.3, [-9.5, 3.4, 36]);

  Kit.red = 1;
  // ---------- hornear ----------
  const poner = (k, m, uv) => { const o = new T.Mesh(k.geo(uv), m); o.matrixAutoUpdate = false; g.add(o); return o; };
  const mapa = hornearSuelo(focos, amb);
  { const p = [], u = [], c = [], ix = [], nn = [], q = new T.Color(), cara = (x0, x1, z0, z1, y, col, uv) => { const o = p.length / 3; q.set(col); p.push(x0, y, z1, x1, y, z1, x1, y, z0, x0, y, z0); u.push(...uv); for (let i = 0; i < 4; i++) { c.push(q.r, q.g, q.b); nn.push(0, 1, 0); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
    const malla = (m, orden) => { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); b.setAttribute('color', new T.Float32BufferAttribute(c, 3)); b.setIndex(ix.slice()); const o = new T.Mesh(b, m); o.matrixAutoUpdate = false; g.add(o); p.length = u.length = c.length = nn.length = ix.length = 0; return o; };
    cara(-WX, WX, -ZZ, ZZ, 0, '#b8692f', [-11, 8, 11, 8, 11, -8, -11, -8]); malla(matSuelo(tPiso, mapa, [WX, ZZ], 1));
    for (const [x0, x1, z0, z1, col, b, lx] of alfombras) { const h = lx ? 0.018 : 0.012, d = 0.12, an = lx ? z1 - z0 : x1 - x0, L = (lx ? x1 - x0 : z1 - z0) / an / 1.0; cara(x0, x1, z0, z1, h, b, Array(8).fill(0.5)); cara(x0 + d, x1 - d, z0 + d, z1 - d, h + 0.006, col, lx ? [0, 0, 0, L, 1, L, 1, 0] : [0, 0, 1, 0, 1, L, 0, L]); } malla(matSuelo(tTela, mapa, [WX, ZZ], 0)); }
  g.userData.utiles = repartir(nN, nS);
  poner(par.iluminar(focos, amb, [], 0.4), M.pared, 0.5);
  poner(nN.iluminar(focos, amb), M.veta, 0.6); poner(nS.iluminar(focos, amb), M.veta, 0.6); const hornearAla = (k, i) => poner(k.iluminar(focos.filter(f => Math.sign(f.p[0]) === ALAS[i].lado && Math.abs(f.p[2] - ALAS[i].z) < 6 && Math.abs(f.p[0]) > 15), { abajo: [0.32, 0.22, 0.19], arriba: [0.5, 0.42, 0.4] }), M.veta, 0.6); ALAS.forEach((a, i) => { a.malla = hornearAla(alasK[i], i); a.fino = hornearAla(finos[i], i); });
  const fExt = [F(0, 4, 34, 9, 2.6, [1, 0.6, 0.25]), F(0, 11, 37, 7, 1.6, [1, 0.6, 0.3]), ...fCasas]; for (const x of [-7, 7]) for (const z of [36, 42, 48]) fExt.push(F(x, 3, z, 3.5, 1.9, [1, 0.62, 0.28]));
  const extM = poner(ext.iluminar(fExt, { abajo: [0.1, 0.13, 0.28], arriba: [0.24, 0.34, 0.66] }), M.nieve);

  // ---------- letreros ----------
  const cartel = (txt, c, w, h, p, ry, tam = 150) => { const t = lienzo(1024, 1024 * h / w | 0, (x, W1, H1) => { x.fillStyle = c; x.beginPath(); x.roundRect(6, 6, W1 - 12, H1 - 12, 44); x.fill(); x.lineWidth = 16; x.strokeStyle = '#ffd34d'; x.stroke(); x.fillStyle = '#fffaf0'; x.font = `700 ${tam}px Navidad, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowOffsetY = 6; x.fillText(txt, W1 / 2, H1 / 2 + 8, W1 - 90); }); const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, color: '#f0e6da' })); o.position.set(...p); o.rotation.y = ry; g.add(o); return o; };
  decorar();
  for (const a of ALAS) { cartel(a.nombre, a.color, 6.4, 1.6, [a.lado * (NX - 0.42), 8.7, a.z], -a.lado * PI / 2); a.juguetes.forEach((j, n) => { const nom = { camion: 'Camiones', carro: 'Carros', tren: 'Trenes', avion: 'Aviones', cohete: 'Cohetes', helicoptero: 'Helicópteros', osito: 'Ositos', conejo: 'Conejos', pinguino: 'Pingüinos', muneca: 'Muñecas', castillo: 'Castillos', unicornio: 'Unicornios', tambor: 'Tambores', guitarra: 'Guitarras', trompeta: 'Trompetas', robot: 'Robots', pelota: 'Pelotas', patineta: 'Patinetas' }[j]; cartel(nom, a.color, 2.6, 0.6, [a.lado * 42.4, 3.35, a.z + (n - 1) * 5.4], -a.lado * PI / 2, 140); }); }
  for (const r of [0, PI]) { cartel('CORREO', ROJO, 2.6, 0.65, [3.2, 2.9, -20.5 + (r ? -0.02 : 0.02)], r, 150); cartel('Envolver', VER, 3, 0.75, [0, 4.1, 14.72 + (r ? -0.03 : 0.03)], r, 160); } cartel('Cocina', ROJO, 2.6, 0.65, [-11.4, 4.3, -31.6], 0, 150); cartel('Vestidor', VER, 2.8, 0.7, [11.6, 2.75, -30.5], 0, 150); cartel('Trineo', ROJO, 4, 1, [0, 9.4, 31.5], PI, 180); cartel('POLO NORTE', ROJO, 2.4, 0.6, [-9.5, 2.6, 35.8], PI, 140); cartel('TALLER DE SANTA', '#8c1621', 9, 1.7, [0, 9.7, zf + 0.1], 0, 120);

  function decorar() {
    const plano = (t, w, h, p, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); o.position.set(...p); o.rotation.y = ry; g.add(o); return o; };
    plano(lienzo(768, 1024, (x, w, h) => { x.fillStyle = '#d9b071'; x.fillRect(40, 30, w - 80, h - 60); x.fillStyle = '#f8e7bd'; x.fillRect(56, 60, w - 112, h - 120); for (const y of [12, h - 64]) { x.fillStyle = '#c79347'; x.beginPath(); x.roundRect(6, y, w - 12, 52, 26); x.fill(); } x.textAlign = 'center'; x.fillStyle = '#b81a26'; x.font = '700 78px Navidad, serif'; x.fillText('La lista de Santa', w / 2, 160, w - 150); x.font = '46px Mano, cursive'; x.textAlign = 'left'; TURNOS.flatMap(t => t.cartas.map(c => c.nino)).slice(0, 15).forEach((n, i) => { const X = 100 + (i % 2) * 300, Y = 250 + (i >> 1) * 82; x.fillStyle = '#1f7a40'; x.fillText('✔', X, Y); x.fillStyle = '#4a2a1a'; x.fillText(n, X + 50, Y, 220); }); }), 3.5, 4.66, [-6.7, 9.2, -ZZ + 0.12], 0);
    plano(lienzo(512, 512, (x, w) => { const c = w / 2; x.fillStyle = '#c98a1e'; x.beginPath(); x.arc(c, c, 252, 0, 7); x.fill(); x.fillStyle = '#8c1621'; x.beginPath(); x.arc(c, c, 232, 0, 7); x.fill(); x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(c, c, 200, 0, 7); x.fill(); x.fillStyle = '#7a1620'; x.font = '700 54px Navidad, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) x.fillText(i, c + Math.sin(i * PI / 6) * 162, c - Math.cos(i * PI / 6) * 162 + 4); x.font = '700 34px Navidad, serif'; x.fillStyle = '#1f7a40'; x.fillText('Polo Norte', c, c + 74); }), 3.6, 3.6, [6.7, 9.2, -ZZ + 0.14], 0);
    for (const [L, w] of [[0.8, 0.13], [1.2, 0.08]]) { const m = new T.Mesh(new T.BoxGeometry(w, L, 0.05).translate(0, L / 2 - 0.12, 0), new T.MeshBasicMaterial({ color: '#2a1310' })); m.position.set(6.7, 9.2, -ZZ + 0.2 + L * 0.03); g.add(m); agujas.push(m); }
  }
  const ruedas = []; for (const a of ALAS) for (const [dz, y, r, v] of [[-3.9, 9.5, 0.95, 0.35], [-2.72, 10.55, 0.55, -0.6], [3.9, 9.5, 0.95, -0.35], [2.72, 10.55, 0.55, 0.6]]) ruedas.push([a.lado * (NX - 0.4), y, a.z + dz, r, v, -a.lado * PI / 2]); for (const s of [-1, 1]) ruedas.push([s * 12.9 - 0.45, 5, 28.95, 0.55, 0.9, PI], [s * 12.9 + 0.5, 5.15, 28.95, 0.42, -1.18, PI]);
  const engr = new T.InstancedMesh(geoEngranaje(), matDin, ruedas.length); engr.frustumCulled = false; g.add(engr);

  // ---------- estanterías instanciadas ----------
  const _o = new T.Object3D();
  for (const e of estantes.values()) { e.malla = new T.InstancedMesh(geoJuguete(e.j, e.c), matDin, e.sitios.length); e.ala = ALAS.find(a => a.juguetes.includes(e.j)); e.pintar = i => { const s = e.sitios[i]; _o.position.set(s.x, s.y, s.z); _o.rotation.set(0, s.ry, 0); _o.scale.setScalar(s.ok ? 1.15 : 0.0001); _o.updateMatrix(); e.malla.setMatrixAt(i, _o.matrix); e.malla.instanceMatrix.needsUpdate = true; }; e.sitios.forEach((_, i) => e.pintar(i)); e.malla.computeBoundingSphere(); g.add(e.malla); }

  // ---------- bombillitas, nieve, cielo ----------
  const uT = { value: 0 }, uP = { value: 1 };
  const puntos = (n, attr, vs, fs, op = {}) => { const b = new T.BufferGeometry(); for (const k in attr) b.setAttribute(k, new T.Float32BufferAttribute(attr[k], attr[k].length / n)); const p = new T.Points(b, new T.ShaderMaterial({ uniforms: { t: uT, px: uP, ...op.u }, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: op.b ?? T.AdditiveBlending })); p.frustumCulled = false; return p; };
  { const p = [], c = [], q = new T.Color(); for (const [x, y, z, k] of luces) { p.push(x, y, z); q.set(k); c.push(q.r, q.g, q.b); }
    g.add(puntos(luces.length, { position: p, tono: c }, 'attribute vec3 tono;varying vec3 v;uniform float t,px;void main(){float f=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);v=tono*(.65+.6*sin(t*2.+f*6.28));vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(px*.34/-m.z,2.,70.);}', 'varying vec3 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(v*a*a*.9+vec3(1.)*smoothstep(.36,.1,d)*.9,1.);}')); }
  { const p = [], c = [], q = new T.Color(); for (const [x, y, z, r, k, i] of halos) { p.push(x, y, z, r); q.set(k); c.push(q.r * i, q.g * i, q.b * i); }
    const b = puntos(halos.length, { position: p.filter((_, i) => i % 4 < 3), radio: p.filter((_, i) => i % 4 === 3), tono: c }, 'attribute vec3 tono;attribute float radio;varying vec3 v;uniform float t,px;void main(){float f=fract(sin(dot(position,vec3(2.9,8.2,7.7)))*43758.5);v=tono*(.9+.1*sin(t*7.+f*40.)*sin(t*4.3+f*9.));vec4 m=modelViewMatrix*vec4(position,1.);float L=length(m.xyz);v*=smoothstep(.4,2.,L);m.xyz*=1.-min(.6,radio*.3)/L;gl_Position=projectionMatrix*m;gl_PointSize=min(px*radio*1.35/-m.z,900.);}', 'varying vec3 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(v*(a*a*a*.8+a*a*.2),1.);}'); b.renderOrder = 3; g.add(b);
    const s = []; for (let i = 0; i < 260; i++) s.push(rr(-15, 15), rr(0.5, 12), rr(-31, 31)); g.add(puntos(260, { position: s }, 'uniform float t,px;varying float a;void main(){float f=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);vec3 q=position;q.y=mod(q.y-t*(.08+f*.12),12.)+.3;q.x+=sin(t*.3+f*30.)*.7;q.z+=cos(t*.25+f*50.)*.7;a=pow(.5+.5*sin(t*(1.+f)+f*60.),3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(px*.05/-m.z,1.5,16.)*step(.6,-m.z);}', 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.8,.42)*a*smoothstep(1.,0.,d)*.9,1.);}')); }
  const nieve = (() => { const p = []; for (let i = 0; i < 900; i++) p.push(Math.random() * 60, Math.random() * 24, Math.random() * 60); return puntos(900, { position: p }, 'uniform float t,px;uniform vec3 c;varying float a;void main(){vec3 q=position;q.y-=t*1.3;q.x+=sin(t*.6+position.z)*.6;q=mod(q-c,vec3(60.,24.,60.))+c;a=(q.z>32.6||q.x<-60.||q.z<-100.)?.85:0.;vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=a*clamp(px*.075/-m.z,1.,14.);}', 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.98,1.),a*smoothstep(1.,.3,d));}', { b: T.NormalBlending, u: { c: { value: new T.Vector3() } } }); })(); escena.add(nieve);
  const cielo = new T.Mesh(new T.SphereGeometry(380, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { t: uT }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p;uniform float t;float h(vec3 q){return fract(sin(dot(q,vec3(12.98,78.23,45.16)))*43758.5);}
    void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 c=mix(vec3(.05,.1,.26),vec3(.006,.012,.05),pow(y,.55));vec3 g=floor(d*170.);float s=step(.9975,h(g));c+=s*(.35+.45*sin(t*1.5+h(g+3.)*6.28))*y*1.6;
    float a=atan(d.x,d.z);float w=sin(a*3.+t*.08)*.09+sin(a*7.-t*.12)*.04;float b=exp(-pow((y-.33-w)*7.,2.))*(.6+.4*sin(a*22.+t*.5+sin(a*9.)*2.));c+=mix(vec3(.05,.75,.42),vec3(.35,.2,.8),clamp((y-.3-w)*4.+.3,0.,1.))*b*.5;
    float m=dot(d,normalize(vec3(-.45,.42,.8)));c+=vec3(.95,.96,1.)*smoothstep(.9975,.9982,m)+vec3(.25,.32,.5)*pow(max(m,0.),90.)*.7;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` })); cielo.renderOrder = -10; cielo.frustumCulled = false; escena.add(cielo);
  // fuego
  const fuego = new T.Mesh(new T.PlaneGeometry(2.9, 2.6), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: uT, f: { value: 0.6 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform float t,f;float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);
    #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5)
    return mix(mix(H(i),H(i+vec2(1,0)),q.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),q.x),q.y);}
    void main(){float x=abs(u.x-.5)*2.;float r=n(vec2(u.x*5.,u.y*3.-t*2.4))*.6+n(vec2(u.x*11.,u.y*6.-t*4.))*.4;float a=smoothstep(0.,.55,r+f*.75-u.y*1.25-x*x*.9);vec3 c=mix(vec3(.9,.13,.02),vec3(1.,.8,.25),a*a);gl_FragColor=vec4(c*a*1.5,a);
    #include <colorspace_fragment>
    }` })); fuego.position.set(0, 1.55, -30.9); g.add(fuego);

  // ---------- movimiento de fondo ----------
  const ligero = p => { Kit.bajo = true; const k = regalo(p[0], p[1], 0.62, 0.5, 0.62); Kit.bajo = false; return k; }; const pares = [['#d3202c', '#ffd34d'], ['#1f8a45', '#fff'], ['#2559c9', '#fff'], ['#8a43cf', '#ffd34d']].map(p => { const m = new T.InstancedMesh(ligero(p).geo(), matDin, 14); m.frustumCulled = false; g.add(m); return m; });
  const aviones = new T.InstancedMesh(geoJuguete('avion', 'rojo', true), matDin, 4); aviones.frustumCulled = false; g.add(aviones);
  const trenG = [geoJuguete('tren', 'rojo'), (() => { const k = new Kit(); k.box(COL.verde, [0.22, 0.13, 0.34], [0, 0.13, 0]); for (let i = 0; i < 3; i++) k.put(regalo(el(['#d3202c', '#2559c9', '#f7f0e2']), '#ffd34d', 0.12, 0.1, 0.1), [0, 0.19, -0.1 + i * 0.1]); for (const x of [-0.11, 0.11]) for (const z of [-0.1, 0.1]) k.cyl('#26262c', [0.05, 0.05, 0.03], [x, 0.05, z], [0, 0, PI / 2], 0, 10); return k.geo(); })()].map((ge, i) => { const m = new T.InstancedMesh(ge, matDin, i ? 5 : 1); m.frustumCulled = false; g.add(m); return m; });
  const visibilidad = p => { // qué partes se pueden ver desde donde está el jugador
    const lado = Math.abs(p.x) > NX + 0.5 ? Math.sign(p.x) : 0, fuera = p.z > ZZ + 0.5; extM.visible = fuera || !lado; nieve.visible = extM.visible;
    for (const a of ALAS) { const dentro = lado === a.lado && Math.abs(p.z - a.z) < 10.7; a.ve = fuera ? p.z < 48 && a.z > 0 : (dentro || (!lado ? Math.abs(p.z - a.z) < (API.ahorro ? 14 : 34) : a.lado !== lado && Math.abs(p.z - a.z) < 10.7)); a.cerca = dentro; a.malla.visible = a.ve; a.fino.visible = a.ve && (dentro || fuera || Math.abs(p.z - a.z) < 14); }
    for (const e of estantes.values()) { e.malla.visible = e.ala.fino.visible && (e.ala.cerca || !API.ahorro); const g2 = geoJuguete(e.j, e.c, !e.ala.cerca); if (e.malla.geometry !== g2) e.malla.geometry = g2; }
  };
  const animar = (t, dt, cam) => {
    visibilidad(cam);
    uT.value = t; cielo.position.copy(cam); nieve.material.uniforms.c.value.set(cam.x - 30, Math.max(-2, cam.y - 10), cam.z - 30);
    let n = 0; for (const m of pares) { for (let i = 0; i < 14; i++, n++) { const s = n % 2 ? 1 : -1, z = ((n * 2.14 + t * 0.9) % 60) - 30; _o.position.set(s * 12.6, 5.97, s * z); _o.rotation.set(0, n, 0); _o.scale.setScalar(1); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); } m.instanceMatrix.needsUpdate = true; }
    for (let i = 0; i < 4; i++) { const a = t * 0.4 + i * 1.571, r = 8 + (i % 2) * 1.5; _o.position.set(Math.cos(a) * r, 8 + Math.sin(t * 0.7 + i) * 0.8 + i * 0.4, Math.sin(a) * r); _o.rotation.set(0, -a, -0.35, 'YXZ'); _o.scale.setScalar(2.6); _o.updateMatrix(); aviones.setMatrixAt(i, _o.matrix); } aviones.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 6; i++) { const a = -t * 0.22 + i * 0.185; _o.position.set(Math.cos(a) * 6, 0.09, Math.sin(a) * 6); _o.rotation.set(0, PI - a, 0); _o.scale.setScalar(2.5); _o.updateMatrix(); const m = trenG[i ? 1 : 0]; m.setMatrixAt(i ? i - 1 : 0, _o.matrix); m.instanceMatrix.needsUpdate = true; }
    ruedas.forEach(([x, y, z, r, v, ry], i) => { _o.position.set(x, y, z); _o.rotation.set(0, ry, t * v, 'YXZ'); _o.scale.setScalar(r); _o.updateMatrix(); engr.setMatrixAt(i, _o.matrix); }); engr.instanceMatrix.needsUpdate = true; _o.rotation.order = 'XYZ'; { const h = new Date(), m = h.getMinutes() + h.getSeconds() / 60; agujas[0].rotation.z = -(h.getHours() % 12 + m / 60) * PI / 6; agujas[1].rotation.z = -m * PI / 30; }
    const f = fuego.material.uniforms.f; f.value += (fuego.userData.meta - f.value) * Math.min(1, dt);
  };
  fuego.userData.meta = 0.75;
  const fotografiar = renderer => { const rt = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), c = new T.CubeCamera(0.1, 200, rt); c.position.set(0, 3, 13); escena.add(c); REF.cubo.value = null; animar(0, 0, c.position); for (const a of ALAS) a.malla.visible = a.fino.visible = true; c.update(renderer, escena); escena.remove(c); REF.cubo.value = rt.texture; };
  const API = { fotografiar, ahorro: false, grupo: g, estantes, animar, fuego, uP, nieve, cielo };
  return API;
}

// Mapa de luz del suelo: cada foco con sombras de los muebles, más el oscurecido de contacto.
function hornearSuelo(focos, amb) {
  const e = 4, w = WX * 2 * e, h = ZZ * 2 * e, L = new Float32Array(w * h * 3).fill(0), cj = choques.filter(c => c.y0 < 0.7 && c.z0 < ZZ && c.y1 > 0.3), A = new Float32Array(w * h).fill(1);
  for (const c of cj) { const m = 1.3; for (let j = Math.max(0, (c.z0 - m + ZZ) * e | 0); j < Math.min(h, (c.z1 + m + ZZ) * e); j++) for (let i = Math.max(0, (c.x0 - m + WX) * e | 0); i < Math.min(w, (c.x1 + m + WX) * e); i++) { const x = (i + 0.5) / e - WX, z = (j + 0.5) / e - ZZ, d = Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1)); A[j * w + i] = Math.min(A[j * w + i], 0.42 + 0.58 * Math.min(1, d / m)); } }
  for (const f of focos) {
    const [fx, fy, fz] = f.p, al = f.r * 2.6, cerca = cj.filter(c => Math.max(c.x0 - fx, 0, fx - c.x1) < al && Math.max(c.z0 - fz, 0, fz - c.z1) < al && !(fx > c.x0 && fx < c.x1 && fz > c.z0 && fz < c.z1));
    for (let j = Math.max(0, (fz - al + ZZ) * e | 0); j < Math.min(h, (fz + al + ZZ) * e); j++) for (let i = Math.max(0, (fx - al + WX) * e | 0); i < Math.min(w, (fx + al + WX) * e); i++) {
      const x = (i + 0.5) / e - WX, z = (j + 0.5) / e - ZZ, dx = fx - x, dz = fz - z, d2 = dx * dx + dz * dz + fy * fy; if (d2 > al * al) continue;
      let v = 1; for (const c of cerca) { // rayo del suelo al foco contra cada caja
        let a = 0.001, b = Math.min(1, c.y1 / fy); const ax = (c.x0 - x) / dx, bx = (c.x1 - x) / dx, az = (c.z0 - z) / dz, bz = (c.z1 - z) / dz; a = Math.max(a, Math.min(ax, bx), Math.min(az, bz)); b = Math.min(b, Math.max(ax, bx), Math.max(az, bz)); if (b > a) { v = Math.min(v, 1 - Math.min(1, (b - a) * Math.sqrt(d2) * 2.2)); if (v <= 0) break; } }
      if (v <= 0) continue; const d = Math.sqrt(d2), q = f.i * v * (fy / d * 0.75 + 0.25) / (1 + d2 / (f.r * f.r) * 4) * (1 - d2 / (al * al)), o = (j * w + i) * 3; L[o] += f.c[0] * q; L[o + 1] += f.c[1] * q; L[o + 2] += f.c[2] * q;
    }
  }
  const D = new Uint16Array(w * h * 4), H = T.DataUtils.toHalfFloat; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; for (let q = 0; q < 3; q++) { let v = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h) continue; const p = a || b ? 1 : 3; v += L[(y * w + x) * 3 + q] * p; n += p; } D[o + q] = H((amb.arriba[q] + v / n) * A[j * w + i]); } D[o + 3] = H(1); }
  const t = new T.DataTexture(D, w, h, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}
