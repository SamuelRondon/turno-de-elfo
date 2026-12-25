// El caso de la lista robada: pistas en los turnos 4 y 5, persecución en el cielo en el 6 y, desde el 8, Trasto en patineta por el taller.
import * as T from 'three';
import { Kit, matDin, lienzo, renglones } from './kit.js';
import { PAPELES } from './datos.js';
import { regalo, COSAS, geoJuguete } from './juguetes.js';
import { sonar, hablando, persecucion } from './audio.js';
import { frase, de } from './frases.js';
import { crearAldea, ALTO } from './aldea.js';
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI, _o = new T.Object3D(), VEL = 7, GOLPES = 8, MORADO = '#6b2fa0', ORO = '#f0b83a', LIMA = '#a9d86e';
const PISTAS = [
  { de: [9.4, 5.4], a: [-12, 2.3], papel: ['¡Ji, ji!', 'La lista la tengo yo.', '¡A que no me encuentras!'] },
  { de: [-7.6, 0], a: [12.2, 2.6], caja: true, papel: ['MI PLAN', '1. Apagar la luz', '2. Llevarme el saco', '3. ¡Reírme mucho!'] },
];
export class Pistas {
  constructor(j) {
    this.j = j; const g = this.g = new T.Group(), M = (k, q = g) => { const m = new T.Mesh(k.geo ? k.geo() : k, matDin); q.add(m); return m; }; g.visible = false; j.mundo.grupo.add(g);
    const s = new T.Shape(); s.ellipse(0, 0.03, 0.062, 0.12, 0, PI * 2); const p = new T.Shape(); p.ellipse(0, 0.19, 0.03, 0.035, 0, PI * 2); this.hu = new T.InstancedMesh(new T.ShapeGeometry([s, p], 10).rotateX(-PI / 2).rotateY(PI), new T.MeshBasicMaterial({ color: '#c77dff', transparent: true, opacity: 0.95, side: 2, depthWrite: false, toneMapped: false }), 160); this.hu.frustumCulled = false; this.hu.count = 0; g.add(this.hu);
    const k = new Kit(); for (let i = 0; i < 9; i++) k.cyl(i % 2 ? MORADO : '#fff4e2', [0.035, 0.035, 0.13], [0, 0.065 + i * 0.13, 0], undefined, 0, 10); k.tor(MORADO, [0.11, 0.035, PI], [0.11, 1.17, 0], undefined, 0, 14).cyl('#fff4e2', [0.2, 0.26, 0.08], [0, 0.04, 0], undefined, 0, 18); this.palo = M(k);
    this.caja = new T.Group(); g.add(this.caja); M(regalo(MORADO, LIMA, 0.7, 0.6, 0.7, false), this.caja); this.tapa = new T.Group(); this.tapa.position.y = 0.6; this.caja.add(this.tapa); M(new Kit().rbox('#8244bd', [0.78, 0.13, 0.78], 0.03, [0, 0.06, 0]).sph(LIMA, [0.17, 0.11, 0.08], [-0.15, 0.2, 0], [0, 0, 0.4]).sph(LIMA, [0.17, 0.11, 0.08], [0.15, 0.2, 0], [0, 0, -0.4]), this.tapa);
    this.mu = new T.Group(); this.caja.add(this.mu); const r = new Kit(); for (let i = 0; i < 9; i++) r.tor('#c9ccd4', [0.13, 0.018], [0, i * 0.075, 0], [PI / 2 + 0.12, 0, 0], 0, 14); M(r, this.mu); const d = M(j.sorpresas.duende.children[0].geometry, this.mu); d.position.y = 0.38; d.scale.setScalar(0.8);
    this.tex = lienzo(640, 560, () => { }); this.nota = new T.Mesh(new T.PlaneGeometry(0.6, 0.525), new T.MeshBasicMaterial({ map: this.tex, transparent: true, side: 2 })); g.add(this.nota);
    this.p = V(0, 0.95, 0); j.ctrl.boton('pista', this.p, () => this.leer(), { radio: 0.42, nombre: 'Mira la pista', on: () => j.paso === 'pista' && this.fase === 'busca' });
  }
  get P() { return PISTAS[this.n]; }
  empezar(d) {
    const j = this.j, u = j.guia; this.n = j.T.pista; j.paso = 'pista'; j.tPaso = 0; this.fase = 'busca'; this.tL = 0; const [x, z] = this.P.a; u.medir(V(x, 0, z)); u.trazar(V(this.P.de[0], 0, this.P.de[1])); this.ruta = u.ruta; { const L = this.ruta, [a, b] = L[L.length - 1] || this.P.de, dx = x - a, dz = z - b, D = Math.hypot(dx, dz); for (let q = 0.1; q < D - 0.45; q += 0.1) L.push([a + dx * q / D, b + dz * q / D, Math.atan2(dx, dz)]); } u.ult = null; u.ruta = []; this.sale = -d; this.sonada = 0;
    this.g.visible = true; this.hu.count = 0; const c = !!this.P.caja; this.palo.visible = !c; this.caja.visible = c; this.mu.visible = false; this.tapa.position.set(0, 0.6, 0); this.tapa.rotation.set(0, 0, 0); this.palo.position.set(x, 0, z); this.caja.position.set(x, 0, z); this.p.set(x, c ? 0.5 : 0.95, z); this.nota.visible = !c; this.nota.scale.setScalar(1); this.nota.position.set(x, 0.86, z + 0.06); this.nota.rotation.set(0, 0, 0);
    this.tex.pintar((q, w, h) => { q.fillStyle = '#f4e6ff'; q.beginPath(); q.roundRect(6, 6, w - 12, h - 12, 26); q.fill(); q.lineWidth = 12; q.strokeStyle = MORADO; q.stroke(); q.fillStyle = '#4b1f74'; q.textAlign = 'center'; this.P.papel.forEach((l, i, L) => { q.font = `${i ? 70 : 100}px Mano, cursive`; q.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * 104 + 24, w - 60); }); });
    j.luego(d, () => j.dice(frase('pista' + this.n))); j.pinta();
  }
  leer() { const j = this.j; if (this.fase !== 'busca') return; this.fase = 'lee'; this.tL = 0; j._l = null; this.nota.visible = true; if (this.P.caja) { this.mu.visible = true; sonar('resorte'); sonar('globo'); j.chispas(this.p.clone().add(V(0, 0.5, 0)), 90); for (const m of j.ctrl.manos) j.ctrl.vibrar(m, 0.9, 160); } else { sonar('carta'); j.premio(this.p); } j.luego(j.dice(de('duende', 'nota' + this.n), 'duende', 'Duende') + (this.P.caja ? 1.2 : 0.4), () => j.aCampana(j.dice(frase('pista' + this.n + 'b')))); j.pinta(); }
  limpiar() { this.g.visible = false; this.fase = null; }
  // Al principio solo mandan las huellas; si alguien se pierde, aparece la guía dorada.
  objetivo() { return this.fase === 'busca' ? ['Sigue las huellas moradas', this.j.tPaso > 28 ? this.p.clone().add(V(0, 1, 0)) : null] : ['¡Una pista del duende!', null]; }
  act(t, dt, h) {
    if (!this.fase || !this.g.visible) return; const j = this.j; if (j.paso === 'fin') return this.limpiar(); this.sale += dt; const L = this.ruta, N = Math.min(150, Math.floor(L.length / 4)), n = Math.max(0, Math.min(N, Math.floor(this.sale * 9)));
    for (let i = 0; i < n; i++) { const [x, z, a] = L[Math.min(L.length - 1, i * 4)], s = i % 2 ? 1 : -1; _o.position.set(x + Math.cos(a) * s * 0.13, 0.058, z - Math.sin(a) * s * 0.13); _o.rotation.set(0, a, 0); _o.scale.setScalar(1.25 + Math.max(0, Math.sin(i * 0.35 - t * 5)) * 0.35); _o.updateMatrix(); this.hu.setMatrixAt(i, _o.matrix); } this.hu.count = n; this.hu.instanceMatrix.needsUpdate = true;
    if (n < N && n > this.sonada + 3) { this.sonada = n; sonar('toque', 0.8, 0.7 + (n % 3) * 0.12); }
    if (this.P.caja && this.fase === 'busca') { const u = (t * 1.3) % 1, y = Math.max(0, Math.sin(u * PI * 1.6)) * 0.22; this.caja.position.y = y; this.caja.rotation.z = Math.sin(t * 17) * 0.05; if (u < this.uA && h.distanceTo(this.p) < 16) sonar('golpe-caja', 0.5 * (1 - h.distanceTo(this.p) / 18)); this.uA = u; }
    if (this.fase === 'lee') { this.tL += dt; const u = Math.min(1, this.tL / 0.7), d = V(h.x - this.p.x, 0, h.z - this.p.z).normalize(); if (this.P.caja) { this.caja.position.y = 0; this.caja.rotation.set(0, Math.atan2(d.x, d.z), 0); this.tapa.position.set(0, 0.6 + Math.sin(u * PI) * 1.2 - u * 0.55, -u * 0.85); this.tapa.rotation.x = -u * 2.6; const b = 1 + Math.exp(-this.tL * 2.2) * Math.cos(this.tL * 13) * 0.7; this.mu.scale.set(1, Math.max(0.05, b * u), 1); this.mu.position.y = 0.35; this.mu.rotation.z = Math.sin(this.tL * 6) * 0.12 * Math.exp(-this.tL * 0.4); } const lado = V(d.z, 0, -d.x).multiplyScalar(this.P.caja ? 0.62 : 0); this.nota.position.lerp(V(this.p.x + d.x * 0.35 + lado.x, 1.3, this.p.z + d.z * 0.35 + lado.z), Math.min(1, dt * 5)); this.nota.scale.setScalar(1 + u * 0.35); this.nota.lookAt(h.x, 1.4, h.z); }
  }
}

export class Caza {
  constructor(j) {
    this.j = j; const g = this.g = new T.Group(); g.visible = false; j.escena.add(g); const M = (k, q) => { const m = new T.Mesh(k.geo ? k.geo() : k, matDin); q.add(m); return m; };
    // cohete del duende: va de pie encima, mirando hacia atrás, y el saco cuelga debajo
    this.nave = new T.Group(); g.add(this.nave); const k = new Kit(); k.cyl(MORADO, [0.3, 0.34, 1.7], [0, 0, 0], [PI / 2, 0, 0], 0, 22).cyl(LIMA, [0.02, 0.3, 0.6], [0, 0, 1.15], [PI / 2, 0, 0], 0, 22).tor(ORO, [0.33, 0.045], [0, 0, 0.8], undefined, 0, 24).tor(ORO, [0.35, 0.045], [0, 0, -0.8], undefined, 0, 24).cyl('#4a4d58', [0.3, 0.2, 0.25], [0, 0, -0.98], [PI / 2, 0, 0], 0, 18); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; k.box(LIMA, [0.06, 0.5, 0.5], [Math.cos(a) * 0.5, Math.sin(a) * 0.5, -0.7], [0, 0, a - PI / 2]); } this.coh = M(k, this.nave);
    this.llama = new T.Mesh(new Kit().cyl('#ffb02e', [0.2, 0.01, 0.9], [0, 0, -1.5], [PI / 2, 0, 0], 0.8, 14).cyl('#fff3b0', [0.11, 0.01, 0.55], [0, 0, -1.34], [PI / 2, 0, 0], 1.2, 12).geo(), new T.MeshBasicMaterial({ vertexColors: true })); this.nave.add(this.llama);
    this.saco = M(new Kit().sph('#a8743c', [0.55, 0.5, 0.5], [0, -0.85, 0], undefined, 0, 20).cyl('#a8743c', [0.16, 0.34, 0.3], [0, -0.45, 0], undefined, 0, 16).tor(ORO, [0.2, 0.04], [0, -0.4, 0], [PI / 2, 0, 0], 0, 18).put(regalo('#d3202c', '#ffd34d', 0.3, 0.26, 0.3), [0.3, -0.56, -0.25], [0.3, 0.4, -0.4]).put(regalo('#2559c9', '#fff', 0.28, 0.24, 0.28), [-0.3, -0.58, -0.25], [0.3, -0.4, 0.4]), this.nave);
    this.du = new T.Group(); g.add(this.du); this.md = M(j.sorpresas.duende.children[0].geometry, this.du); this.md.rotation.y = PI; for (const p of j.sorpresas.pat) { const q = M(p.geometry, this.md); q.position.copy(p.position); }
    this.globo = M(new Kit().sph('#c77dff', [0.36, 0.44, 0.36], [0, 2.35, 0], undefined, 0, 20).cyl('#c77dff', [0.02, 0.07, 0.08], [0, 1.89, 0], undefined, 0, 10).tubo('#fff4e2', 0.012, [0, 1.87, 0], [0.1, 1.2, 0.1], 0, 5), this.du);
    this.lista = M(new Kit().box('#fff6df', [0.24, 0.42, 0.015], [0, 0, 0]).cyl(ORO, [0.03, 0.03, 0.3], [0, 0.22, 0], [0, 0, PI / 2], 0, 12).cyl(ORO, [0.03, 0.03, 0.3], [0, -0.22, 0], [0, 0, PI / 2], 0, 12).box('#c8202c', [0.16, 0.02, 0.02], [0, 0.12, 0]).box('#1f7a40', [0.16, 0.014, 0.02], [0, 0.05, 0]).box('#1f7a40', [0.16, 0.014, 0.02], [0, -0.01, 0]).box('#1f7a40', [0.16, 0.014, 0.02], [0, -0.07, 0]), this.md); this.lista.position.set(-0.34, 0.75, 0.32); this.lista.rotation.set(-0.2, 0.2, 0.3);
    this.reg = [0, 1, 2, 3].map(i => { const q = new T.Group(); g.add(q); M(regalo(...PAPELES[i], 0.3, 0.26, 0.3), q).position.y = -0.13; const b = new T.Mesh(new T.SphereGeometry(0.29, 20, 14), new T.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.22, depthWrite: false })); q.add(b); q.visible = false; return { m: q, est: 0, u: 0, L: V(0, 0, 0) }; });
    const gb = COSAS.bolaNieve().geo(); this.bolas = Array.from({ length: 4 }, () => { const m = M(gb, g); m.scale.setScalar(1.9); m.visible = false; return { m, on: false, L: V(0, 0, 0) }; });
    this.pM = V(0, 0, 0); this.pS = V(0, 1.55, 22.55); this.R = V(0, 0, 0); j.ctrl.boton('subir', this.pS, () => this.subir(), { radio: 0.55, nombre: '¡Súbete al trineo!', on: () => j.paso === 'caza' && this.fase === 'subir' });
  }
  ver(...L) { for (const m of [this.nave, this.du]) m.visible = L.includes(m); }
  empezar() { const j = this.j; j.paso = 'caza'; j.tPaso = 0; this.fase = 'roba'; this.tF = 0; this.golpes = 0; this.g.visible = true; this.ver(this.nave, this.du); this.saco.visible = this.llama.visible = this.lista.visible = true; this.globo.visible = false; this.nave.rotation.set(0, 0, 0); this.du.rotation.set(0, 0, 0); this.du.scale.setScalar(1.1); this.nave.scale.setScalar(1); this.md.rotation.set(0, PI, 0); this.reg.forEach(r => { r.est = 0; r.m.visible = false; }); this.bolas.forEach(b => b.on = b.m.visible = false); j.trineo.carga.visible = false; sonar('chillido'); this.dicho(de('duende', 'huye')); j.chispas(V(0, 2.2, 23.2), 60, '#c77dff'); j.pinta(); }
  dicho(t) { return this.j.dice(t, 'duende', this.fase === 'salvado' ? 'Trasto' : 'Duende'); }
  limpiar() { this.g.visible = false; if (this.fase) persecucion(false); this.fase = null; this.j.trineo.carga.visible = true; this.j.trineo.carga.children.forEach(m => m.visible = true); }
  subir() {
    const j = this.j; if (this.fase !== 'subir') return; this.fase = 'sube'; j._l = null; sonar('cascabel'); persecucion(true);
    j.ctrl.fundir(() => {
      const c = j.ctrl, g = j.trineo.g; j.entrarVuelo(); j.aldea.chimeneas.forEach(q => q.m.visible = false); g.position.set(0, ALTO, -10); j.trineo.carga.visible = true; j.trineo.carga.children.forEach(m => m.visible = false); c.colocar(0.1, -8.55, PI, ALTO + 0.9); j.offV = c.rig.position.clone().sub(g.position); c.alSoltar = it => this.lanzar(it);
      this.bMano = c.boton('manoTrasto', this.pM, () => this.salvar(), { radio: 0.34, nombre: '¡Dale la mano!', on: () => this.fase === 'mano' && this.u > 0.8 }); this.ver(this.nave, this.du); this.du.scale.setScalar(1.5); this.nave.scale.setScalar(1.25); this.fase = 'caza'; this.tF = 0; this.tS = 0.5; this.giro = 0; this.tB = 2; this.fz = 0; this.R.set(0, 6, 22); this.nube = false; sonar('viento'); j.dice(frase('cazaVuelo')); j.pinta();
    });
  }
  // Todo se mueve respecto al trineo: así el jugador nunca siente acelerones.
  aMundo(L, v = V(0, 0, 0)) { return v.copy(L).add(this.j.trineo.g.position); }
  pecho() { return this.aMundo(this.R).add(V(0, 1.2, 0)); }
  lanzar(it) {
    if (it.tipo !== 'nieve') return; const c = this.j.ctrl, m = c.manos[1], g = this.j.trineo.g.position, v = c.vr ? it.v.clone() : m.rayD.clone().multiplyScalar(14); this.tS = 0.28; if (c.vr) v.z -= VEL * 1.7;
    it.L = it.malla.position.clone().sub(g); it.v2 = v; it.T = 0; it.vuela = (q, dt) => this.sigue(q, dt); if (v.length() < 1.2) return; const ori = c.vr ? it.malla.position : m.rayP, dir = v.clone().normalize(), facil = Math.min(1, this.tF / 90); let nota = c.vr ? 0.93 - facil * 0.13 : 0.984 - facil * 0.02;
    const prueba = (p, o) => { const n = p.clone().sub(ori).normalize(), s = c.vr ? n.dot(V(dir.x, n.y, dir.z).normalize()) : n.dot(dir); if (s > nota) { nota = s; it.meta = o; it.dur = Math.max(0.3, p.distanceTo(ori) / 15); } }; if (this.fase === 'caza' && this.golpes < GOLPES) prueba(this.pecho(), { duende: true, p: () => this.R.clone().add(V(0, 1.2, 0)) }); for (const b of this.bolas) if (b.on) prueba(b.m.position, { b, p: () => b.L }); it.L0 = it.L.clone(); if (!it.meta) v.normalize().multiplyScalar(14);
  }
  sigue(it, dt) {
    it.T += dt; const j = this.j, o = it.meta; if (o) { const u = Math.min(1, it.T / it.dur); it.L.lerpVectors(it.L0, o.p(), u); it.L.y += Math.sin(u * PI) * 0.5; if (u >= 1) { const p = this.aMundo(it.L); j.ctrl.quitar(it); if (o.duende) this.acierto(p); else if (o.b.on) { o.b.on = o.b.m.visible = false; sonar('nieve'); j.chispas(p, 30, '#ffffff'); } return; } } else { it.v2.y -= 7 * dt; it.L.addScaledVector(it.v2, dt); if (it.T > 2.2) return j.ctrl.quitar(it); }
    this.aMundo(it.L, it.malla.position); it.malla.rotation.x += dt * 9;
  }
  acierto(p) {
    const j = this.j; if (this.fase !== 'caza' || this.golpes >= GOLPES) return; if (this.giro > 0) { sonar('nieve'); j.chispas(p, 14, '#ffffff'); return; } this.golpes++; this.giro = 1.2; sonar('diana'); sonar('nieve'); j.chispas(p, 60, '#ffffff'); for (const m of j.ctrl.manos) j.ctrl.vibrar(m, 0.6, 80); if (this.golpes % 2) { sonar('chillido', 0.6); return j.pinta(); } /* suelta un regalo cada dos golpes */ const r = this.reg[this.golpes / 2 - 1]; r.est = 1; r.u = 0; r.m.visible = true; r.A = this.R.clone().add(V(0, -0.7, 0)); r.lado = this.golpes % 4 ? 1 : -1;
    if (this.golpes === 4) j.dice(frase('cazaMitad')); else this.dicho(de('duende', 'golpe')); if (this.golpes === GOLPES) { this.saco.visible = false; } j.pinta();
  }
  atrapa(r, mio) { const j = this.j, p = r.m.position.clone(); r.est = 2; r.m.visible = false; const q = j.trineo.carga.children[this.reg.indexOf(r)]; if (q) q.visible = true; sonar('regalo'); if (mio) { sonar('bien'); j.chispas(p, 40); } else j.chispas(p, 12, '#bfe6ff'); j.pinta(); }
  manosFuera() { const c = this.j.ctrl; for (const i of [...c.items]) if (i.tipo === 'nieve') c.quitar(i); }
  salvar() {
    const j = this.j; if (this.fase !== 'mano') return; this.fase = 'salvado'; this.tF = 0; this.de = this.R.clone(); this.globo.visible = false; sonar('globo'); sonar('triunfo'); persecucion(false); j.chispas(this.pM.clone(), 90); for (const m of j.ctrl.manos) j.ctrl.vibrar(m, 1, 220); const sig = (d, f) => j.luego(d, f);
    sig(1.1, () => sig(this.dicho(de('duende', 'salvado')), () => sig(this.dicho(de('duende', 'porque')) + 0.3, () => sig(j.dice(frase('cazaCarta')), () => this.volver())))); j.pinta();
  }
  volver() {
    const j = this.j; this.fase = 'vuelve'; j.ctrl.fundir(() => { const c = j.ctrl, s = j.santa, ya = j.progreso.trasto; j.bajar(); this.limpiar(); const g = j.trineo.g; g.position.set(0, 0, 25); j.trineo.vel = 0; s.sentado = false; j.escena.add(s.g); s.g.position.set(-4.6, 0, 22); s.g.rotation.set(0, 0, 0); c.colocar(3.2, 18.2, Math.atan2(-1.7, -2.3)); j.recordar({ trasto: 1 }); j.aCampana(0); if (!ya) j.ponerSkin('elfo', 'trasto', 0); j.dice(frase('cazaFin')); if (!ya) j.subtitulo += ' (traje «Amigo de Trasto» desbloqueado)'; });
  }
  ayuda() { if (this.fase === 'caza') return this.reg.some(r => r.est === 1) ? '¡Atrapa el regalo con la mira!' : 'Apunta al duende y haz clic para lanzar'; return this.fase === 'mano' ? 'Mira al duende y haz clic' : ''; }
  objetivo() { switch (this.fase) { case 'roba': return ['¡El duende se lleva el saco!', null]; case 'subir': return ['¡Súbete al trineo!', this.pS.clone().add(V(0, 1.1, 0))]; case 'caza': return this.golpes >= GOLPES ? ['¡Atrapa los regalos!', null] : [`¡Dale al duende con nieve! (${this.golpes} de ${GOLPES})`, this.pecho().add(V(0, 1.1, 0))]; case 'mano': return ['¡Dale la mano!', this.pM.clone().add(V(0, 0.75, 0))]; case 'salvado': return ['¡Lo salvaste!', null]; default: return ['', null]; } }
  act(t, dt, h) {
    if (!this.fase) return; const j = this.j, c = j.ctrl, g = j.trineo.g; this.tF += dt; this.llama.scale.set(1, 1, 0.8 + Math.sin(t * 40) * 0.25);
    if (!c.vuelo) { // en el taller: se sube al trineo, agarra el saco y sale volando
      const u = Math.max(0, this.tF - 2.4); this.nave.position.set(Math.sin(t * 3) * 0.12, 2.9 + Math.sin(t * 5) * 0.08 + u * u * 0.9, 24.4 + u * u * 5); this.du.position.copy(this.nave.position).add(V(0, 0.28, 0)); if (u > 0 && u < 3) j.chispas(this.nave.position.clone().add(V(0, 0, -1.5)), 2, '#ffb02e'); if (u > 0 && !this._v) { this._v = 1; sonar('cohetes'); } if (u > 2.4) this.ver(); if (this.fase === 'roba' && this.tF > 2.6) { this._v = 0; this.fase = 'subir'; j.dice(frase('caza')); j.pinta(); } return;
    }
    g.position.z += VEL * dt; g.position.y = ALTO + Math.sin(t * 0.6) * 0.15; c.rig.position.copy(g.position).add(j.offV); h = c.cabeza(); if ((this._c = (this._c || 0) + dt) > 0.4) { this._c = 0; sonar('cascabel'); }
    // antes de que se acabe el pueblo se atraviesa una nube y vuelve a empezar
    if (g.position.z > 296 && !this.nube && this.fase !== 'vuelve') { this.nube = true; c.fundir(() => { g.position.z -= 276; this.nube = false; }, '#e8f1ff'); }
    if (this.fase === 'caza') {
      // el duende va de lado a lado; con el tiempo se cansa y es más fácil darle
      const cansa = Math.max(0.35, 1 - Math.max(0, this.tF - 40) / 60); this.fz += dt * (0.85 + this.golpes * 0.09) * cansa; const x = Math.sin(this.fz) * 4.2 * cansa, y = 3.1 + Math.sin(this.fz * 1.8) * 0.7, z = 7.4 + Math.sin(this.tF * 0.6) * 0.9; this.giro = Math.max(0, this.giro - dt); this.R.lerp(V(x, y, z), Math.min(1, dt * 2.2)); this.aMundo(this.R, this.du.position); this.nave.position.copy(this.du.position).add(V(0, -0.36, 0)); this.nave.rotation.z = -Math.cos(this.fz) * 0.35; this.du.rotation.y = this.giro * this.giro * 14; this.du.rotation.z = this.nave.rotation.z * 0.5; this.du.position.y += Math.abs(Math.sin(t * 7)) * 0.08; if ((this._h = (this._h || 0) + dt) > 0.05) { this._h = 0; j.chispas(this.nave.position.clone().add(V(0, 0, -1.7)), 1, this.golpes > 5 ? '#8c8f9a' : '#c77dff'); }
      // él también lanza: van lentas, se esquivan o se rompen con otra bola
      if (this.golpes && this.golpes < GOLPES && !this.giro && (this.tB -= dt) <= 0) { this.tB = this.golpes > 4 ? 2 : 2.8; const b = this.bolas.find(b => !b.on); if (b) { b.on = b.m.visible = true; b.A = this.R.clone().add(V(0, 0.9, -0.4)); b.B = h.clone().sub(g.position); b.u = 0; sonar('nieve', 0.6, 0.8); } }
      if (this.golpes >= GOLPES && this.reg.every(r => r.est === 2) && !this.giro) { this.fase = 'mano'; this.u = 0; this.A = this.R.clone(); this.manosFuera(); this.globo.visible = true; this.du.rotation.set(0, 0, 0); this.caeN = this.nave.position.clone().sub(g.position); sonar('trueno', 0.6); sonar('crece'); j.chispas(this.nave.position, 120, '#ffb02e'); j.luego(this.dicho(de('duende', 'cae')) * 0.85, () => j.dice(frase('cazaMano'))); j.pinta(); }
      // bola de nieve en la mano: en el visor al apretar; en la PC sale sola
      else if (this.golpes < GOLPES) for (const m of c.manos) if (m.activa && !m.item && (c.vr ? m.press && !m.antes : (this.tS -= dt) <= 0)) { const it = c.item('nieve', COSAS.bolaNieve().geo(), m.pos.toArray(), { alto: 0.15, radio: 0.09, casa: false }); c.agarrar(m, it); }
    }
    for (const r of this.reg) if (r.est === 1) { r.u += dt / 2; const u = Math.min(1, r.u), e = u * u * (3 - 2 * u), H = h.clone().sub(g.position); r.L.lerpVectors(r.A, V(H.x + r.lado * 0.32, H.y - 0.22, H.z + (c.vr ? 0.48 : 1.5)), e); r.L.y += Math.sin(u * PI) * 0.8 + Math.sin(t * 3) * 0.03; this.aMundo(r.L, r.m.position); r.m.rotation.y = t * 1.5; if (u > 0.75) { let si = false; if (c.vr) { for (const m of c.manos) if (m.activa && m.pos.distanceTo(r.m.position) < 0.3) { si = true; c.vibrar(m, 0.7, 70); } } else { const m = c.manos[1], q = r.m.position.clone().sub(m.rayP), k = q.dot(m.rayD); si = k > 0 && q.addScaledVector(m.rayD, -k).length() < 0.3; } if (si) this.atrapa(r, true); else if (r.u > 3.2) this.atrapa(r, false); /* si se te pasa, lo atrapa Santa */ } }
    for (const b of this.bolas) if (b.on) { b.u += dt / 1.7; b.L.lerpVectors(b.A, b.B, b.u); b.L.y += Math.sin(Math.min(1, b.u) * PI) * 0.9; this.aMundo(b.L, b.m.position); if (b.u >= 1) { b.on = b.m.visible = false; if (h.clone().sub(g.position).distanceTo(b.B) < 0.3) { for (const m of c.manos) c.vibrar(m, 0.8, 120); sonar('golpe-suave'); j.chispas(V(0, 0, -0.6).applyQuaternion(c.camara.getWorldQuaternion(new T.Quaternion())).add(h), 40, '#ffffff'); } } }
    if (this.fase === 'mano') { // el cohete cae y el duende baja en su globo hasta quedar al alcance
      this.u = Math.min(1, this.u + dt / 3.6); const e = this.u * this.u * (3 - 2 * this.u), H = h.clone().sub(g.position), k = c.vr ? 0.82 : 1.5; this.du.scale.setScalar(1.5 - e * 0.5); this.R.lerpVectors(this.A, V(H.x - 0.34, H.y - 1.12 + Math.sin(t * 2.4) * 0.05, H.z + k), e); this.aMundo(this.R, this.du.position); this.du.rotation.z = Math.sin(t * 5) * 0.14; this.pM.copy(this.du.position).add(V(0.08, 0.68, -0.3)); this.caeN.y -= dt * this.tF * 0.09; this.caeN.z += dt * 3; this.aMundo(this.caeN, this.nave.position); this.nave.rotation.x += dt * 4; this.nave.rotation.z += dt * 6; if (this.caeN.y < -9) this.nave.visible = false; else j.chispas(this.nave.position, 1, '#8c8f9a');
    }
    if (this.fase === 'salvado' || this.fase === 'vuelve') { const u = Math.min(1, this.tF / 0.9); this.R.lerpVectors(this.de, V(-0.5, 1.42, 2.75), u); this.R.y += Math.sin(u * PI) * 0.35; this.aMundo(this.R, this.du.position); this.du.scale.setScalar(1 - u * 0.1); this.du.rotation.z = 0; this.du.rotation.y = Math.sin(t * 1.3) * 0.12; this.du.position.y += hablando() ? Math.abs(Math.sin(t * 6)) * 0.03 : 0; this.nave.visible = false; }
  }
}

// Desde el turno 8, Trasto estrena su patineta alrededor del árbol.
export class Trasto {
  constructor(j) { this.j = j; const g = this.g = new T.Group(); g.visible = false; j.mundo.grupo.add(g); const p = new T.Mesh(geoJuguete('patineta', 'morado'), matDin); p.scale.setScalar(1.7); g.add(p); this.a = 1; this.v = 0; this.esp = 0; this.p = p; }
  act(t, dt, h) {
    const j = this.j, g = this.g; if (!(g.visible = !!j.progreso.trasto && j.turno >= 7 && !['menu', 'duende', 'tutorial', 'vestir'].includes(j.paso) && !j.ctrl.vuelo)) return;
    if (!this.d) { const s = j.sorpresas; this.d = new T.Group(); g.add(this.d); this.d.add(new T.Mesh(s.duende.children[0].geometry, matDin)); for (const q of s.pat) { const m = new T.Mesh(q.geometry, matDin); m.position.copy(q.position); this.d.add(m); } const b = new T.Box3().setFromObject(this.p); this.d.position.y = b.max.y - g.position.y - (b.max.y - b.min.y) * 0.15; this.d.rotation.y = 0.5; }
    const R = 7.1, d = Math.hypot(h.x - g.position.x, h.z - g.position.z), cerca = d < 2; this.v += ((cerca ? 0 : 2.6) - this.v) * Math.min(1, dt * 4); this.a -= this.v * dt / R; g.position.set(Math.cos(this.a) * R, 0, Math.sin(this.a) * R); const rumbo = Math.atan2(Math.sin(this.a), -Math.cos(this.a)); g.rotation.y = rumbo; g.rotation.z = Math.sin(t * 2.2) * 0.06; const mira = cerca ? Math.atan2(h.x - g.position.x, h.z - g.position.z) - rumbo : 0.5, q = mira - this.d.rotation.y; this.d.rotation.y += Math.atan2(Math.sin(q), Math.cos(q)) * Math.min(1, dt * 6);
    this.esp -= dt; if (cerca && this.esp <= 0 && !hablando() && j.tSub <= 0) { this.esp = 14; j.sorpresas.decir(de('duende', 'amigo'), g, 3, 'duende'); }
  }
}
