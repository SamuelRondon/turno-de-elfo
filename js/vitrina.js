// Vitrina del menú (muestra a Santa y a tu elfo con cada traje) y dibujos de los juguetes para las cartas.
import * as T from 'three';
import { Kit, matDin } from './kit.js';
import { geoJuguete } from './juguetes.js';
import { geoMano } from './personajes.js';
import { TURNOS } from './datos.js';
const P_S = [-1.7, -11.6], P_E = [-3.75, -13.2];
export class Vitrina {
  constructor(escena, juego, cam, rig) {
    Object.assign(this, { juego, cam, rig, on: false }); const g = this.g = new T.Group(), R = juego.reflejo; g.visible = false; g.position.set(P_E[0], 0, P_E[1]); escena.add(g); const k = new Kit(); k.cyl('#a81722', [0.62, 0.7, 0.22], [0, 0.11, 0], undefined, 0, 30).tor('#f0b83a', [0.63, 0.03], [0, 0.22, 0], [Math.PI / 2, 0, 0], 0, 30); g.add(new T.Mesh(k.geo(), matDin));
    const e = this.elfo = new T.Group(); e.position.y = 0.22; e.scale.setScalar(1.25); g.add(e); this.cuerpo = new T.Mesh(R.ropa('verde'), matDin); this.cuerpo.position.y = 1.56; const cab = R.cab.clone(true); cab.position.set(0, 1.56, 0); cab.children.forEach(c => c.visible = true); this.brazos = new T.Mesh(new T.BufferGeometry(), matDin); this.manos = [0, 1].map(() => new T.Mesh(new T.BufferGeometry(), matDin)); this.manos.forEach((m, i) => { m.position.set(i ? 0.33 : -0.33, 1.02, -0.12); m.rotation.set(-0.6, 0, 0); }); e.add(this.cuerpo, cab, this.brazos, ...this.manos);
  }
  pon() { const s = this.juego.skinDe('elfo'); if (s === this.skin) return; this.skin = s; this.cuerpo.geometry.dispose(); this.cuerpo.geometry = this.juego.reflejo.ropa(s); this.brazos.geometry.dispose(); const k = new Kit(); for (const d of [-1, 1]) k.tubo(COLORES_[s] || '#1f8a45', 0.05, [d * 0.13, 1.32, 0.04], [d * 0.26, 1.15, 0.03], 0, 10).tubo(COLORES_[s] || '#1f8a45', 0.045, [d * 0.26, 1.15, 0.03], [d * 0.32, 1.05, -0.07], 0, 10).sph(COLORES_[s] || '#1f8a45', 0.052, [d * 0.26, 1.15, 0.03], undefined, 0, 9); this.brazos.geometry = k.geo(); this.manos.forEach((m, i) => { m.geometry.dispose(); m.geometry = geoMano(!i, true, true, s); }); }
  abrir() { const j = this.juego; if (this.on || j.ctrl.vuelo || j.santa.sentado) return; this.on = true; const s = j.santa; this.antes = { sp: s.g.position.clone(), m: s.meta, r: s.ruta, v: s.g.visible, rig: this.rig.position.clone(), ry: this.rig.rotation.y, cp: this.cam.position.clone(), cr: this.cam.rotation.clone() }; s.g.position.set(P_S[0], 0, P_S[1]); s.g.visible = true; s.meta = s.ruta = null; s.globo.visible = false; s.tTexto = 0; this.g.visible = true; this.skin = null; this.pon(); }
  cerrar() { if (!this.on) return; this.on = false; const s = this.juego.santa, a = this.antes; s.g.position.copy(a.sp); s.meta = a.m; s.ruta = a.r; s.g.visible = a.v; this.rig.position.copy(a.rig); this.rig.rotation.y = a.ry; this.cam.position.copy(a.cp); this.cam.rotation.copy(a.cr); this.g.visible = false; }
  act(t) { this.pon(); this.rig.position.set(0, 0, 0); this.rig.rotation.y = 0; const est = this.cam.aspect < 1; this.cam.position.set(est ? -2.6 : 0.2 + Math.sin(t * 0.3) * 0.25, 2.3, est ? -20 : -17.6); this.cam.lookAt(est ? -2.6 : 0.55, est ? 0.6 : 1.95, -12); this.elfo.rotation.y = Math.sin(t * 0.6) * 0.7 - 0.1; }
}
const COLORES_ = { verde: '#1f8a45', rojo: '#c8202c', azul: '#2559c9', dorado: '#e0a024', jengibre: '#b5713a', hielo: '#8fd0f5', renito: '#8f5a33' };
// Un dibujo por juguete pedido, con trazos de crayón encima.
export function dibujos(renderer) {
  const e = new T.Scene(), c = new T.PerspectiveCamera(30, 1, 0.1, 10), out = {}; e.background = new T.Color('#fffdf6'); e.add(new T.HemisphereLight('#ffffff', '#c9b8a8', 3)); const l = new T.DirectionalLight('#fff', 1.6); l.position.set(1, 2, 2); e.add(l); renderer.setPixelRatio(1); renderer.setSize(336, 336, false); const m = new T.Mesh(new T.BufferGeometry(), matDin), b = new T.Box3(), q = new T.Vector3(), z = new T.Vector3(); e.add(m);
  for (const u of TURNOS) for (const C of u.cartas) { const id = C.j + C.color; if (out[id] || C.oculto) continue; m.geometry = geoJuguete(C.j, C.color); m.geometry.computeBoundingBox(); b.copy(m.geometry.boundingBox); b.getCenter(q); b.getSize(z); const r = Math.max(z.y, Math.hypot(z.x, z.z) * 0.9) * 2.25; c.position.set(q.x + r * 0.5, q.y + r * 0.28, q.z + r * 0.82); c.lookAt(q); renderer.render(e, c); const v = document.createElement('canvas'); v.width = v.height = 336; const x = v.getContext('2d'); x.drawImage(renderer.domElement, 0, 0, 336, 336); x.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 150; i++) { x.strokeStyle = i % 2 ? '#ffffff88' : '#00000033'; x.lineWidth = 1 + (i % 3); const a = i * 53 % 672 - 168, y = i * 97 % 336; x.beginPath(); x.moveTo(a, y); x.lineTo(a + 90, y - 70); x.stroke(); } out[id] = v; }
  return out;
}
