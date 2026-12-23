// La guía: un camino de flechas doradas por el piso que esquiva los muebles y una luz que parpadea justo donde hay que ir.
import * as T from 'three';
import { choques } from './mundo.js';
import { lienzo } from './kit.js';
const E = 0.5, N = 30, SEP = 0.85, _o = new T.Object3D(), _c = new T.Color();
const NAVE = { x0: -44, x1: 44, z0: -32, z1: 55.5 };
export class Guia {
  constructor(j) {
    this.j = j; const g = this.g = new T.Group(); j.escena.add(g); this.tR = 0; this.ruta = []; this.metros = 0;
    const s = new T.Shape(); s.moveTo(0, 0.3); s.lineTo(0.27, -0.02); s.lineTo(0.27, -0.24); s.lineTo(0, 0.06); s.lineTo(-0.27, -0.24); s.lineTo(-0.27, -0.02); s.closePath();
    this.fl = new T.InstancedMesh(new T.ShapeGeometry(s).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.92, side: 2, depthWrite: false, toneMapped: false }), N); this.fl.setColorAt(0, _c.set('#fff')); this.fl.frustumCulled = false; this.fl.count = 0; this.fl.renderOrder = 2; g.add(this.fl);
    // luz de destino: columna suave, aro en el piso y aro que siempre mira al jugador (se ve a través de las paredes)
    const deg = lienzo(8, 128, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffd84d00'); q.addColorStop(0.55, '#ffd84d66'); q.addColorStop(1, '#fff0a8ff'); x.fillStyle = q; x.fillRect(0, 0, w, h); }), mat = (o, m) => new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: 2, toneMapped: false, ...o, ...m });
    this.col = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, 0.5, 0), mat({ map: deg, blending: T.AdditiveBlending })); this.aro = new T.Mesh(new T.RingGeometry(0.78, 1, 40).rotateX(-Math.PI / 2), mat({ color: '#ffd84d' })); this.ojo = new T.Mesh(new T.RingGeometry(0.8, 1, 36), mat({ color: '#ffd84d', depthTest: false })); this.ojo.renderOrder = 7; g.add(this.col, this.aro, this.ojo);
  }
  get zona() { return this.j.mini?.dentro ? this.j.mini.ZONA : NAVE; }
  // Mapa de lo que estorba y distancia de cada cuadro hasta el destino.
  medir(p) {
    const Z = this.zona, w = this.w = Math.round((Z.x1 - Z.x0) / E), h = this.h = Math.round((Z.z1 - Z.z0) / E), n = w * h, r = 0.36; if (this.D?.length !== n) { this.D = new Int32Array(n); this.B = new Uint8Array(n); } const { D, B } = this; D.fill(1e8); B.fill(0); this.Z = Z;
    for (const c of choques) { if (c.y1 <= 0.3 || c.y0 >= 1.4) continue; const i0 = Math.max(0, Math.ceil((c.x0 - r - Z.x0) / E - 0.5)), i1 = Math.min(w - 1, Math.floor((c.x1 + r - Z.x0) / E - 0.5)), k0 = Math.max(0, Math.ceil((c.z0 - r - Z.z0) / E - 0.5)), k1 = Math.min(h - 1, Math.floor((c.z1 + r - Z.z0) / E - 0.5)); for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) B[k * w + i] = 1; }
    const cx = (p.x - Z.x0) / E - 0.5, cz = (p.z - Z.z0) / E - 0.5; let m = 1e9; const cerca = []; for (let k = Math.max(0, cz - 9 | 0); k < Math.min(h, cz + 10); k++) for (let i = Math.max(0, cx - 9 | 0); i < Math.min(w, cx + 10); i++) if (!B[k * w + i]) { const d = Math.hypot(i - cx, k - cz); cerca.push([d, k * w + i]); if (d < m) m = d; }
    const cubos = [[]]; for (const [d, q] of cerca) if (d < m + 1.2) { D[q] = 0; cubos[0].push(q); }
    for (let d = 0; d < cubos.length; d++) for (const q of cubos[d] || []) { if (D[q] !== d) continue; const x = q % w, z = q / w | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const X = x + a, Y = z + b; if (!a && !b || X < 0 || Y < 0 || X >= w || Y >= h) continue; const u = Y * w + X; if (B[u] || (a && b && (B[z * w + X] || B[Y * w + x]))) continue; const e = d + (a && b ? 7 : 5); if (e < D[u]) { D[u] = e; (cubos[e] ??= []).push(u); } } }
  }
  trazar(h) {
    const { D, w, Z } = this, H = this.h; let x = Math.floor((h.x - Z.x0) / E), z = Math.floor((h.z - Z.z0) / E), q = -1, m = 1e9; for (let r = 0; r < 4 && q < 0; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const X = x + a, Y = z + b; if (X < 0 || Y < 0 || X >= w || Y >= H) continue; const u = Y * w + X; if (D[u] < 1e8 && D[u] + (a * a + b * b) * 5 < m) { m = D[u] + (a * a + b * b) * 5; q = u; } }
    this.ruta = []; if (q < 0) { this.metros = 0; return; } this.metros = D[q] / 5 * E; const P = [[h.x, h.z]]; for (let n = 0; n < 160 && D[q] > 0; n++) { const X = q % w, Y = q / w | 0; let mj = q; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const i = X + a, k = Y + b; if (i < 0 || k < 0 || i >= w || k >= H) continue; const u = k * w + i; if (D[u] < D[mj] && !(a && b && (D[Y * w + i] >= 1e8 || D[k * w + X] >= 1e8))) mj = u; } if (mj === q) break; q = mj; P.push([Z.x0 + (q % w + 0.5) * E, Z.z0 + ((q / w | 0) + 0.5) * E]); }
    // se alisa y se reparte en puntos a la misma distancia
    const L = P.map((_, i) => { let a = 0, b = 0, n = 0; for (let k = -2; k <= 2; k++) { const o = P[i + k]; if (o) { a += o[0]; b += o[1]; n++; } } return i ? [a / n, b / n] : P[0]; }); let falta = 0; for (let i = 1; i < L.length; i++) { const [a, b] = L[i - 1], dx = L[i][0] - a, dz = L[i][1] - b, d = Math.hypot(dx, dz) || 1e-6; for (; falta <= d; falta += 0.1) this.ruta.push([a + dx * falta / d, b + dz * falta / d, Math.atan2(dx, dz)]); falta -= d; }
  }
  act(t, dt, h, p) {
    const j = this.j, si = !!p && !['menu', 'vuelo', 'aterriza', 'fin', 'despedida'].includes(j.paso) && !j.ctrl.vuelo; this.g.visible = si; if (!si) { this.metros = 0; this.ult = null; return; }
    this.tR -= dt; if (!this.ult || this.tR <= 0) { const z = this.zona; if (!this.ult || this.ult.distanceTo(p) > 0.6 || this.Z !== z || (this.nCh !== choques.length) || (this.viejo = (this.viejo || 0) + 1) > 8) { this.medir(p); this.ult = p.clone(); this.nCh = choques.length; this.viejo = 0; } this.trazar(h); this.tR = 0.25; }
    const L = this.ruta, paso = SEP * 10, fase = (t * 0.9 % 1) * paso; let n = 0; for (let i = 0; i < N; i++) { const q = L[Math.round(7 + i * paso + fase)]; if (!q) break; const u = Math.round(7 + i * paso + fase), borde = Math.min(1, (L.length - u) / 8, u / 14), pul = 0.5 + 0.5 * Math.sin(i * 0.8 - t * 6); _o.position.set(q[0], 0.055, q[1]); _o.rotation.set(0, q[2], 0); _o.scale.setScalar(Math.max(0.001, borde * (0.62 + pul * 0.22) * (i < 14 ? 1 : 1 - (i - 14) / 18))); _o.updateMatrix(); this.fl.setMatrixAt(n, _o.matrix); this.fl.setColorAt(n++, _c.set('#ffb000').lerp(_blanco, pul * 0.45)); }
    this.fl.count = n; this.fl.instanceMatrix.needsUpdate = true; this.fl.instanceColor.needsUpdate = true;
    // parpadeo del destino
    const b = 0.5 + 0.5 * Math.sin(t * 7), d = Math.hypot(p.x - h.x, p.z - h.z), alto = Math.max(1.2, p.y + 0.5), r = 0.55 + b * 0.08; this.col.position.set(p.x, 0.03, p.z); this.col.scale.set(r, alto, r); this.col.material.opacity = 0.12 + b * 0.4; this.aro.position.set(p.x, 0.06, p.z); this.aro.scale.setScalar(0.62 + (t * 1.1 % 1) * 0.45); this.aro.material.opacity = 1 - (t * 1.1 % 1); const D3 = p.distanceTo(h); this.ojo.visible = d > 3; const cerca = Math.max(0, Math.min(1, (d - 1.1) / 1.2)); this.col.material.opacity *= cerca; this.col.visible = cerca > 0.02; this.ojo.position.set(p.x, p.y - 0.35, p.z); this.ojo.lookAt(h); this.ojo.scale.setScalar(D3 * (0.026 + b * 0.012)); this.ojo.material.opacity = 0.25 + b * 0.7;
  }
  // Para la mini guía de la pantalla: hacia dónde girar (0 = al frente) y cuántos metros faltan.
  rumbo(h, yaw) { const q = this.ruta[Math.min(this.ruta.length - 1, 16)] || (this.ult && [this.ult.x, this.ult.z]); if (!this.g.visible || !q) return null; const a = Math.atan2(-(q[0] - h.x), -(q[1] - h.z)) - yaw; return [Math.atan2(Math.sin(a), Math.cos(a)), Math.max(1, Math.round(Math.max(this.metros, Math.hypot(this.ult.x - h.x, this.ult.z - h.z))))]; }
}
const _blanco = new T.Color('#fff6c8');
