// Paneles con botones dentro del mundo: sirven igual con la mano, con el rayo y con el mouse.
import * as T from 'three';
import { lienzo } from './kit.js';
import { sonar } from './audio.js';
export class Panel {
  constructor(ctrl, padre, w, alto, px = 1024) {
    this.ctrl = ctrl; this.w = w; this.alto = alto; this.px = px; this.py = Math.round(px * alto / w); this.tex = lienzo(px, this.py, () => { });
    this.malla = new T.Mesh(new T.PlaneGeometry(w, alto), new T.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false })); this.malla.visible = false; this.malla.renderOrder = 7; padre.add(this.malla); this.bs = []; this.sobre = null; this.quat = new T.Quaternion();
  }
  // botones: { id, x, y, w, h, txt, act, col, off, marca }
  abrir(fondo, botones) { this.cerrar(); this.fondo = fondo; this.lista = botones; this.malla.visible = true; this.ctrl.paneles.push(this); this.bs = botones.filter(b => !b.off).map(b => this.ctrl.boton(b.id, [0, 0, 0], m => { sonar('toque'); b.act(m); }, { rect: [b.w / this.px * this.w, b.h / this.px * this.w], quat: this.quat, panel: this })); this.bs.forEach((q, i) => q.d = botones.filter(b => !b.off)[i]); this.pintar(); this.situar(); }
  cerrar() { this.malla.visible = false; const f = b => b.panel !== this; this.ctrl.botones = this.ctrl.botones.filter(f); this.ctrl.paneles = this.ctrl.paneles.filter(p => p !== this); this.bs = []; this.sobre = null; }
  get abierto() { return this.malla.visible; }
  marcar(id) { if (id === this.sobre) return; this.sobre = id; if (id) sonar('toque', 0.4); this.pintar(); }
  pintar() { this.tex.pintar((x, w, h) => { this.fondo(x, w, h); for (const b of this.lista) dibujarBoton(x, b, b.id === this.sobre); }); }
  // Coloca el panel en p mirando hacia el punto q; los botones van con él.
  poner(p, q) { this.malla.position.copy(p); this.malla.lookAt(q.x, p.y + (q.y - p.y) * 0.35, q.z); this.situar(); }
  situar() { this.malla.updateWorldMatrix(true, false); this.malla.getWorldQuaternion(this.quat); const e = this.w / this.px; for (const b of this.bs) { const d = b.d; this.malla.localToWorld(b.pos.set((d.x + d.w / 2) * e - this.w / 2, this.alto / 2 - (d.y + d.h / 2) * e, 0)); } }
}
export function marco(x, w, h, col = '#7a1620', borde = '#ffd34d') { x.fillStyle = col; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 56); x.fill(); x.lineWidth = 12; x.strokeStyle = borde; x.stroke(); }
export function dibujarBoton(x, b, sobre) {
  x.save(); x.globalAlpha = b.off ? 0.5 : 1; x.fillStyle = sobre ? '#fff6df' : b.col || '#a92330'; x.beginPath(); x.roundRect(b.x, b.y, b.w, b.h, Math.min(34, b.h / 2.6)); x.fill(); x.lineWidth = b.marca ? 9 : 5; x.strokeStyle = b.marca || sobre ? '#ffd34d' : '#ffffff55'; x.stroke(); x.fillStyle = sobre ? '#7a1620' : '#fff8ea'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = b.s || 50; do x.font = `${s}px Mano, cursive`; while (x.measureText(b.txt).width > b.w - 34 && --s > 20); x.fillText(b.txt, b.x + b.w / 2, b.y + b.h / 2 + 2); x.restore();
}
