// Manos, agarre, física sencilla y movimiento (visor y PC).
import * as T from 'three';
import { matDin, lienzo } from './kit.js';
import { choques } from './mundo.js';
import { geoJuguete } from './juguetes.js';
import { nomJuguete } from './datos.js';
import { geoMano } from './personajes.js';
import { sonar, ajustes } from './audio.js';

const V = () => new T.Vector3(), _a = V(), _b = V(), _c = V(), _q = new T.Quaternion(), ARR = new T.Vector3(0, 1, 0);
// Libera la memoria de la tarjeta gráfica de algo que ya no se va a ver.
export const tirar = o => o.traverse(m => { m.geometry?.dispose(); if (m.material && m.material !== matDin) { m.material.map?.dispose(); m.material.dispose(); } });
export class Control {
  constructor(renderer, escena, camara, mundo) {
    Object.assign(this, { renderer, escena, camara, mundo }); this.paneles = []; this.modal = false; this.giros = 0; this.saltos = 0; this.pasos = 0; this.items = []; this.botones = []; this.zonas = []; this.teclas = {}; this.vuelo = false; this.libre = true; this.yaw = 0; this.pitch = 0; this.alturaExtra = 0;
    this.rig = new T.Group(); escena.add(this.rig); this.rig.add(camara); camara.position.set(0, 1.55, 0); camara.rotation.order = 'YXZ';
    this.manos = [0, 1].map(i => { const m = { i, pos: V(), quat: new T.Quaternion(), rayP: V(), rayD: V(), activa: false, item: null, press: false, antes: false, hist: [], blanco: null }; m.malla = new T.Mesh(geoMano(!i, true, false), matDin); m.malla.visible = false; escena.add(m.malla); m.linea = new T.Mesh(new T.CylinderGeometry(0.004, 0.004, 1, 5).translate(0, 0.5, 0), new T.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: 0.6 })); m.linea.visible = false; escena.add(m.linea); m.halo = new T.Mesh(new T.RingGeometry(0.86, 1, 28), new T.MeshBasicMaterial({ color: '#ffd84d', transparent: true, opacity: 0.9, depthTest: false })); m.halo.visible = false; m.halo.renderOrder = 9; escena.add(m.halo); return m; });
    this.vestir(false);
    this.src = [0, 1].map(i => { const r = renderer.xr.getController(i), g = renderer.xr.getControllerGrip(i); this.rig.add(r, g); const s = { r, g, lado: -1, sel: false, ap: false, data: null }; r.addEventListener('connected', e => { s.lado = e.data.handedness === 'left' ? 0 : 1; s.data = e.data; }); r.addEventListener('disconnected', () => { s.lado = -1; s.data = null; s.sel = s.ap = false; }); r.addEventListener('selectstart', () => s.sel = true); r.addEventListener('selectend', () => s.sel = false); r.addEventListener('squeezestart', () => s.ap = true); r.addEventListener('squeezeend', () => s.ap = false); return s; });
    // marca de teletransporte y velo (viñeta + fundido)
    this.marca = new T.Mesh(new T.RingGeometry(0.28, 0.4, 30).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#7dffb0', transparent: true, opacity: 0.9 })); this.marca.visible = false; escena.add(this.marca);
    this.velo = new T.Mesh(new T.SphereGeometry(0.4, 20, 14), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthTest: false, depthWrite: false, uniforms: { v: { value: 0 }, f: { value: 1 }, c: { value: new T.Color(0, 0, 0.02) } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float v,f;uniform vec3 c;void main(){float a=acos(clamp(-normalize(p).z,-1.,1.));gl_FragColor=vec4(c,max(f,v*smoothstep(.42,.75,a)));}' })); this.velo.renderOrder = 99; this.velo.frustumCulled = false; camara.add(this.velo); this.fMeta = 0; this.vMeta = 0;
    // etiqueta con el nombre de lo que señalas y aro que marca dónde va lo que llevas
    this.tEti = lienzo(640, 112, () => { }); this.eti = new T.Mesh(new T.PlaneGeometry(0.5, 0.0875), new T.MeshBasicMaterial({ map: this.tEti, transparent: true, depthTest: false, toneMapped: false })); this.eti.visible = false; this.eti.renderOrder = 10; escena.add(this.eti);
    this.guia = new T.Group(); for (let i = 0; i < 2; i++) this.guia.add(new T.Mesh(new T.RingGeometry(0.93 - i * 0.2, 1 - i * 0.2, 40), new T.MeshBasicMaterial({ color: i ? '#ffffff' : '#7dffb0', transparent: true, opacity: i ? 0.35 : 0.95, depthTest: false, toneMapped: false }))); this.guia.children.forEach(m => m.renderOrder = 8); this.guia.visible = false; escena.add(this.guia);
    this._pc();
  }
  rotulo(txt, p, ojo) { if (txt !== this._eti) { this._eti = txt; this.tEti.pintar((x, w, h) => { x.font = '58px Mano, cursive'; const a = Math.min(w - 8, x.measureText(txt).width + 56); x.fillStyle = '#7a1620ee'; x.beginPath(); x.roundRect((w - a) / 2, 8, a, h - 16, 44); x.fill(); x.lineWidth = 5; x.strokeStyle = '#ffd34d'; x.stroke(); x.fillStyle = '#fff8ea'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 3, w - 40); }); } this.eti.visible = true; this.eti.position.copy(p); this.eti.lookAt(ojo); this.eti.scale.setScalar(Math.max(0.75, p.distanceTo(ojo) * 0.62)); }
  get vr() { return this.renderer.xr.isPresenting; }
  _pc() {
    const el = this.renderer.domElement; addEventListener('keydown', e => { if (!e.repeat) { this.teclas[e.code] = true; this.tecla?.(e.code); } }); addEventListener('keyup', e => this.teclas[e.code] = false); addEventListener('blur', () => this.teclas = {});
    el.addEventListener('mousedown', e => { if (this.vr || !this.activoPC) return; if (document.pointerLockElement !== el) { try { const p = el.requestPointerLock?.(); p?.catch?.(() => { this.sinCaptura = true; }); if (!p && !el.requestPointerLock) this.sinCaptura = true; } catch { this.sinCaptura = true; } if (!this.sinCaptura) return; } if (e.button === 0) { this.clic = Math.min(3, (this.clic || 0) + 1); } });
    addEventListener('mousemove', e => { if (document.pointerLockElement === el || (this.sinCaptura && this.activoPC && e.buttons & 2)) this.girar(e.movementX, e.movementY); }); addEventListener('contextmenu', e => e.preventDefault());
  }
  girar(dx, dy) { const k = 0.0023 * ajustes.sens; this.yaw -= dx * k; this.pitch = Math.max(-1.35, Math.min(1.35, this.pitch - dy * k)); }
  vestir(si, traje) { this.manos.forEach((m, i) => { m.gA = geoMano(!i, true, si, traje); m.gC = geoMano(!i, false, si, traje); m.malla.geometry = m.gA; }); }
  vibrar(m, f = 0.5, ms = 40) { if (!ajustes.vibra) return; const s = this.src.find(s => s.lado === m.i); try { s?.data?.gamepad?.hapticActuators?.[0]?.pulse(f, ms); } catch { } }
  cabeza(v = V()) { return this.camara.getWorldPosition(v); }
  colocar(x, z, yaw, y = 0) { if (this.vr) { const f = _a.set(0, 0, -1).applyQuaternion(this.camara.quaternion), h = Math.atan2(-f.x, -f.z); this.rig.rotation.y = yaw - h; } else { this.rig.rotation.y = 0; this.yaw = yaw; this.pitch = 0; this.camara.rotation.set(0, yaw, 0); } _b.set(this.camara.position.x, 0, this.camara.position.z).applyAxisAngle(ARR, this.rig.rotation.y); this.rig.position.set(x - _b.x, y + (this.vr ? this.alturaExtra : 0), z - _b.z); this.rig.updateMatrixWorld(true); }
  fundir(fn, col = '#000005') { this.velo.material.uniforms.c.value.set(col); this.fMeta = 1; clearTimeout(this._f); this._f = setTimeout(() => { fn(); this.fMeta = 0; }, 450); }

  item(tipo, geo, pos, op = {}) { const malla = geo.isObject3D ? geo : new T.Mesh(geo, matDin); malla.position.set(...pos); if (op.rot) malla.rotation.set(...op.rot); this.escena.add(malla); const it = { tipo, malla, v: V(), alto: op.alto ?? 0.4, radio: op.radio ?? 0.15, mano: null, quieto: true, t: 0, casa: op.casa === false ? null : { p: malla.position.clone(), q: malla.quaternion.clone() }, ...op.datos, cara: op.cara, coge: op.coge }; this.items.push(it); return it; }
  quitar(it) { if (!it || it.fuera) return; it.fuera = true; if (it.mano) { it.mano.item = null; it.mano = null; } this.escena.remove(it.malla); const i = this.items.indexOf(it); if (i >= 0) this.items.splice(i, 1); if (['carta', 'etiqueta', 'vuelo'].includes(it.tipo)) tirar(it.malla); }
  boton(id, pos, act, op = {}) { const b = { id, pos: pos.isVector3 ? pos : new T.Vector3(...pos), act, radio: op.radio ?? 0.16, on: op.on ?? (() => true), jala: op.jala, nombre: op.nombre, rect: op.rect, quat: op.quat, panel: op.panel }; this.botones.push(b); return b; }
  zona(id, pos, r, acepta, mete, dentro, auto) { const z = { auto, id, pos: pos && (pos.isVector3 ? pos : new T.Vector3(...pos)), r, acepta, mete, dentro }; this.zonas.push(z); return z; }
  centro(it, v) { return v.set(0, it.alto / 2, 0).applyQuaternion(it.malla.quaternion).add(it.malla.position); }

  buscar(m) {
    let mejor = null, nota = 1e9; const lejos = this.vr ? 3 : 4.2;
    const prueba = (p, r, o) => { const d = p.distanceTo(m.pos); let s = 1e9; if (d < 0.17 + r) s = d; _c.copy(p).sub(m.rayP); const t = _c.dot(m.rayD); if (t > 0 && t < lejos) { const q = Math.sqrt(Math.max(0, _c.lengthSq() - t * t)); if (q < r + 0.05 + t * 0.035) s = Math.min(s, 1 + q / (r + 0.1) + t * 0.12); } if (s < nota) { nota = s; mejor = { ...o, p: p.clone(), r }; } };
    // paneles: rectángulos exactos, con la mano o apuntando
    for (const b of this.botones) if (b.rect && b.on()) { const n = _a.set(0, 0, 1).applyQuaternion(b.quat), dn = m.rayD.dot(n), t = _b.copy(b.pos).sub(m.rayP).dot(n) / (dn || 1e-6), dentro = q => { _c.sub(b.pos).applyQuaternion(_q.copy(b.quat).invert()); return Math.abs(_c.x) < b.rect[0] / 2 && Math.abs(_c.y) < b.rect[1] / 2 && Math.abs(_c.z) < q; }; let s = 1e9; _c.copy(m.pos).addScaledVector(m.rayD, 0.05); if (this.vr && dentro(0.09)) s = -1; else if (dn < -0.05 && t > 0 && t < 6) { _c.copy(m.rayP).addScaledVector(m.rayD, t); if (dentro(0.02)) s = -0.5 + t * 0.01; } if (s < nota) { nota = s; mejor = { b, p: b.pos.clone(), r: 0.05 }; } }
    if (this.modal) return mejor;
    for (const b of this.botones) if (!b.rect && b.on()) prueba(b.pos, b.radio, { b });
    for (const it of this.items) if (!it.mano && !it.vuela) prueba(this.centro(it, _a), Math.max(0.13, it.radio), { it });
    if (this.libre && !this.vuelo && this.mundo.grupo.visible) for (const e of this.mundo.estantes.values()) { const s0 = e.sitios[0]; if (Math.abs(s0.x - m.pos.x) > 34 || Math.abs(s0.z - m.pos.z) > 22) continue; e.sitios.forEach((s, i) => { if (s.ok) prueba(_a.set(s.x, s.y + 0.23, s.z), 0.26, { e, i }); }); }
    return mejor;
  }
  agarrar(m, it) {
    if (it.mano) it.mano.item = null; it.mano = m; m.item = it; it.quieto = false; it.tocado = true; it.t = 0; it.v.set(0, 0, 0); m.hist.length = 0; const inv = m.quat.clone().invert(); it.relQ = inv.clone().multiply(it.malla.quaternion); it.relP = it.malla.position.clone().sub(m.pos).applyQuaternion(inv);
    const c = this.centro(it, V()); it.lejos = !this.vr || c.distanceTo(m.pos) > 0.3; if (it.lejos) { const e = new T.Euler().setFromQuaternion(m.quat, 'YXZ'); if (!it.cara) it.relQ = inv.clone().multiply(new T.Quaternion().setFromAxisAngle(ARR, e.y + Math.PI * 0.85)); it.meta = V().set(0, -it.alto / 2, 0).applyQuaternion(it.relQ).add(new T.Vector3(0, 0, -0.1 - it.radio * 0.7)); } sonar(COGE[it.tipo] || (it.tipo === 'juguete' ? 'j-' + it.j : 'agarrar'), it.tipo === 'juguete' ? 0.6 : 1); this.vibrar(m); it.coge?.(it, m); this.alAgarrar?.(it, m);
  }
  soltar(m) {
    const it = m.item; if (!it) return; const c = this.centro(it, V()); m.item = null; it.mano = null;
    for (const z of this.zonas) if (z.acepta(it) && (this.enZona(z, c) || (!this.vr && this.rayoZona(z, m)))) { z.mete(it, m); return; }
    if (this.vr && m.hist.length > 1) { const a = m.hist[0], b = m.hist[m.hist.length - 1], dt = Math.max(0.01, b.t - a.t); it.v.copy(b.p).sub(a.p).divideScalar(dt).multiplyScalar(it.tipo === 'nieve' ? 1.7 : 1.25); } else it.v.copy(m.rayD).multiplyScalar(this.vuelo ? 9 : it.tipo === 'nieve' ? 14 : 2.2).add(_a.set(0, this.vuelo ? 3 : 0.8, 0)); if (this.vuelo && this.velVuelo) { if (!this.vr) it.v.z += this.velVuelo; } sonar('soltar'); this.alTirar?.(it); this.alSoltar?.(it);
  }
  enZona(z, p) { return z.dentro ? z.dentro(p) : z.pos.distanceTo(p) < z.r; }
  rayoZona(z, m) { for (let t = 0.3; t < 4.6; t += 0.15) if (this.enZona(z, _b.copy(m.rayP).addScaledVector(m.rayD, t))) return true; return false; }
  bloqueado(x, z, r = 0.27) { for (const c of choques) if (c.y1 > 0.3 && c.y0 < 1.4 && x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) return c; return null; }
  mover(dx, dz) { const q = Math.hypot(dx, dz) || 1; this.quiere = { x: dx / q, z: dz / q }; this.pasos += Math.hypot(dx, dz); const h = this.cabeza(_a), x = h.x, z = h.z; if (this.bloqueado(x, z)) { const c = this.bloqueado(x, z), r = 0.28, ops = [[c.x0 - r - x, 0], [c.x1 + r - x, 0], [0, c.z0 - r - z], [0, c.z1 + r - z]].sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); for (const [ox, oz] of ops) if (!this.bloqueado(x + ox, z + oz)) { this.rig.position.x += ox; this.rig.position.z += oz; return; } } if (!this.bloqueado(x + dx, z)) this.rig.position.x += dx; else dx = 0; if (!this.bloqueado(x + dx, z + dz)) this.rig.position.z += dz; }
  girarRig(a) { this.giros++; const h = this.cabeza(V()); this.rig.position.sub(h).applyAxisAngle(ARR, a).add(h); this.rig.rotation.y += a; this.rig.position.y = this.vuelo ? this.rig.position.y : this.alturaExtra; }
  destino(m) { if (m.rayD.y > -0.03) return null; const t = Math.min(10, m.rayP.y / -m.rayD.y), h = this.cabeza(_a); const fx = m.rayP.x + m.rayD.x * t, fz = m.rayP.z + m.rayD.z * t, d = Math.hypot(fx - h.x, fz - h.z), n = Math.ceil(d / 0.2); let ok = null; for (let i = 1; i <= n; i++) { const x = h.x + (fx - h.x) * i / n, z = h.z + (fz - h.z) * i / n; if (this.bloqueado(x, z)) break; ok = { x, z }; } return ok; }

  act(t, dt) {
    this.quiere = null; let mx = 0, mz = 0, gira = 0, tele = null; const u = this.velo.material.uniforms;
    if (this.vr) {
      for (const m of this.manos) { m.activa = false; m.antes = m.press; m.press = false; }
      for (const s of this.src) {
        if (s.lado < 0 || !s.data) continue; const m = this.manos[s.lado], gp = s.data.gamepad; m.activa = s.g.visible || s.r.visible; if (!m.activa) continue; (s.g.visible ? s.g : s.r).updateWorldMatrix(true, false); s.r.updateWorldMatrix(true, false); (s.g.visible ? s.g : s.r).matrixWorld.decompose(m.pos, m.quat, _a); m.rayP.setFromMatrixPosition(s.r.matrixWorld); m.rayD.set(0, 0, -1).transformDirection(s.r.matrixWorld);
        m.press = s.sel || s.ap || !!(gp?.buttons[0]?.pressed || gp?.buttons[1]?.pressed); const mano = !!s.data.hand;
        if (!mano && gp?.axes.length >= 4) { const ax = gp.axes[2], ay = gp.axes[3]; if (s.lado === 0) { if (Math.hypot(ax, ay) > 0.15) { mx = ax; mz = ay; } const b = gp.buttons[5]?.pressed; if (b && !this._y) { this.alturaExtra = this.alturaExtra ? 0 : 0.4; if (!this.vuelo) this.rig.position.y = this.alturaExtra; } this._y = b; const q = gp.buttons[4]?.pressed; if (q && !this._x) this.alMenu?.(); this._x = q; } else { if (!ajustes.giro) { if (Math.abs(ax) > 0.25 && !this._t) { gira = ax; this.girarRig(-ax * 1.9 * ajustes.sens * dt); } } else if (Math.abs(ax) > 0.7 && !this._g) { this.girarRig(-Math.sign(ax) * ajustes.giro * Math.PI / 180); this._g = true; } if (Math.abs(ax) < 0.4) this._g = false; if (ay < -0.7) this._t = true; if (this._t && !this.vuelo) { tele = this.destino(m); if (ay > -0.4) { this._t = false; if (tele) this.saltar(tele); tele = null; } } } }
        else if (mano && m.press && !m.antes && !m.item && !this.vuelo && !this.buscar(m)) { const d = this.destino(m); if (d) this.saltar(d); }
      }
      if (this.vuelo || this.modal) mx = mz = 0;
      if (mx || mz) { const f = _a.set(0, 0, -1).applyQuaternion(this.camara.getWorldQuaternion(_q)); f.y = 0; f.normalize(); const v = 3.4 * ajustes.vel * dt; this.mover((f.x * -mz - f.z * mx) * v, (f.z * -mz + f.x * mx) * v); }
    } else if (this.activoPC) {
      const k = this.teclas, m = this.manos[1]; if (k.ArrowLeft) this.yaw += dt * 1.9 * ajustes.sens; if (k.ArrowRight) this.yaw -= dt * 1.9 * ajustes.sens; this.camara.rotation.set(this.pitch, this.yaw, 0); if (!this.vuelo) { const a = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0), w = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0), L = Math.hypot(a, w); if (L) { const v = (k.ShiftLeft ? 6.5 : 4) * ajustes.vel * dt / L, s = Math.sin(this.yaw), c = Math.cos(this.yaw); this.mover((a * c - w * s) * v, (-a * s - w * c) * v); } }
      this.camara.updateWorldMatrix(true, false); this.camara.getWorldQuaternion(m.quat); this.cabeza(m.rayP); m.rayD.set(0, 0, -1).applyQuaternion(m.quat); m.pos.set(0.3, -0.24, -0.6).applyQuaternion(m.quat).add(m.rayP); m.activa = true; m.antes = false; m.press = false; if (this.clic) { this.clic--; if (m.item) this.soltar(m); else { const b = this.buscar(m); if (b) this.usar(m, b); } } this.manos[0].activa = false;
    }
    this.marca.visible = !!tele; if (tele) this.marca.position.set(tele.x, 0.04, tele.z);
    this.vMeta = this.vr && ajustes.borde && (mx || mz || gira) ? 0.85 : 0; u.v.value += (this.vMeta - u.v.value) * Math.min(1, dt * 8); u.f.value += Math.sign(this.fMeta - u.f.value) * Math.min(Math.abs(this.fMeta - u.f.value), dt * 2.6); this.velo.visible = u.v.value > 0.01 || u.f.value > 0.01;
    // manos
    const ojo = this.cabeza(V()); this.eti.visible = false; this.guia.visible = false; let sobre = null;
    for (const m of this.manos) {
      m.malla.visible = m.activa; if (!m.activa) { m.halo.visible = m.linea.visible = false; if (m.item && this.vr) this.soltar(m); continue; }
      m.malla.position.copy(m.pos); m.malla.quaternion.copy(m.quat); const cer = !!m.item || m.press; m.malla.geometry = cer ? m.gC : m.gA; m.hist.push({ p: m.pos.clone(), t }); while (m.hist.length > 3 && t - m.hist[0].t > 0.1) m.hist.shift();
      if (this.vr) { if (m.press && !m.antes && !m.item) { const b = this.buscar(m); if (b) this.usar(m, b); } if (!m.press && m.jala) m.jala = null; if (!m.press && m.item) this.soltar(m); if (m.jala) { const f = (m.jala.y0 - m.pos.y) / 0.22; m.jala.b.jala(Math.max(0, Math.min(1, f))); if (f >= 1) { const b = m.jala.b; m.jala = null; b.act(m); } } }
      const bl = !m.item && !m.jala ? this.buscar(m) : null; if (bl?.b?.panel) sobre = bl.b; m.halo.visible = !!bl && !bl.b?.panel; if (bl && !bl.b?.panel) { const n = bl.b ? bl.b.nombre : bl.it ? bl.it.nombre ?? NOMBRES[bl.it.tipo] : nomJuguete(bl.e.j, bl.e.c); if (n && !this.eti.visible) this.rotulo(n, _b.copy(bl.p).addScaledVector(ARR, bl.r + 0.14), ojo); }
      if (m.item && !this.guia.visible) { const z = this.zonas.find(z => z.pos && z.acepta(m.item)); if (z) { this.guia.visible = this.aros !== false; this.guia.position.copy(z.pos); this.guia.lookAt(ojo); this.guia.scale.setScalar(Math.min(0.55, z.r) * (1 + Math.sin(t * 5) * 0.07)); if (z.auto?.(m.item) && this.centro(m.item, _b).distanceTo(z.pos) < z.r * 0.72) { const it = m.item; m.item = null; it.mano = null; this.vibrar(m, 0.7, 80); z.mete(it, m); } } }
      if (bl) { if (!m.ult || m.ult.distanceTo(bl.p) > 0.05) { m.ult = bl.p; this.vibrar(m, 0.12, 12); } m.halo.position.copy(bl.p); m.halo.lookAt(ojo); m.halo.scale.setScalar((bl.r + 0.06) * (1 + Math.sin(t * 6) * 0.05)); } else m.ult = null;
      const largo = bl ? bl.p.distanceTo(m.pos) : 0; m.linea.visible = this.vr && largo > 0.35; if (m.linea.visible) { m.linea.position.copy(m.pos); m.linea.scale.y = largo; m.linea.quaternion.setFromUnitVectors(ARR, _a.copy(bl.p).sub(m.pos).normalize()); }
    }
    for (const p of this.paneles) p.marcar(sobre?.panel === p ? sobre.id : null);
    this.fisica(t, dt, ojo);
  }
  saltar(d) { this.saltos++; const h = this.cabeza(_a); this.rig.position.x += d.x - h.x; this.rig.position.z += d.z - h.z; this.velo.material.uniforms.f.value = 0.8; }
  usar(m, b) {
    if (b.b) { this.vibrar(m); if (b.b.jala && this.vr) m.jala = { b: b.b, y0: m.pos.y }; else { b.b.jala?.(1); b.b.act(m); } }
    else if (b.it) this.agarrar(m, b.it);
    else { const s = b.e.sitios[b.i]; s.ok = false; s.t = 0; b.e.pintar(b.i); const it = this.item('juguete', geoJuguete(b.e.j, b.e.c), [s.x, s.y, s.z], { rot: [0, s.ry, 0], alto: 0.46, radio: 0.22, casa: false, datos: { j: b.e.j, c: b.e.c, est: [b.e, b.i] } }); this.agarrar(m, it); }
  }
  fisica(t, dt, ojo) {
    for (const it of [...this.items]) {
      const M = it.malla; if (it.mano) { const m = it.mano; if (it.lejos) it.relP.lerp(it.meta, Math.min(1, dt * 12)); M.position.copy(it.relP).applyQuaternion(m.quat).add(m.pos); if (it.cara) { M.position.copy(m.pos).add(_a.set(0, 0.02, 0)); if (!this.vr) { M.position.copy(m.rayP).addScaledVector(m.rayD, it.tipo === 'carta' ? 0.74 : 0.62); M.position.y -= it.tipo === 'carta' ? 0.27 : 0.2; } M.lookAt(ojo.x, ojo.y - 0.15, ojo.z); } else M.quaternion.copy(m.quat).multiply(it.relQ); continue; }
      if (it.vuela) { it.vuela(it, dt); continue; } it.t += dt;
      if (it.quieto) { if (it.est && it.t > 40 && M.position.distanceTo(ojo) > 6) this.quitar(it); else if (it.casa && it.tocado && it.t > 14 && M.position.distanceTo(it.casa.p) > 0.4) this.aCasa(it); continue; }
      it.v.y -= 9.8 * dt; const x = M.position.x + it.v.x * dt, z = M.position.z + it.v.z * dt, y0 = M.position.y; let suelo = 0, choca = false; for (const c of choques) if (x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) { if (c.y1 <= y0 + 0.14) suelo = Math.max(suelo, c.y1); else if (y0 + it.alto > c.y0) choca = true; } if (choca) { it.v.x *= -0.3; it.v.z *= -0.3; } else { M.position.x = x; M.position.z = z; } let y = y0 + it.v.y * dt; if (y <= suelo) { y = suelo; if (it.v.y < -1.2) sonar(it.tipo === 'regalo' || it.tipo === 'practica' ? 'golpe-caja' : BLANDO.includes(it.j) || it.tipo === 'gorro' || it.tipo === 'carta' || it.tipo === 'nieve' || it.tipo === 'comida' ? 'golpe-suave' : METAL.includes(it.j) || it.tipo === 'martillo' || it.tipo === 'bola' ? 'golpe-metal' : 'golpe', Math.min(1, -it.v.y / 4)); it.v.y *= -0.32; it.v.x *= 0.6; it.v.z *= 0.6; if (Math.abs(it.v.y) < 0.6) { it.v.set(0, 0, 0); it.quieto = true; it.t = 0; } } M.position.y = y;
      const e = _e.setFromQuaternion(M.quaternion, 'YXZ'); M.quaternion.slerp(_q.setFromEuler(_e2.set(0, e.y, 0)), Math.min(1, dt * 5)); if (y < -5) this.aCasa(it);
      const c = this.centro(it, _b); for (const q of this.zonas) if (q.acepta(it) && this.enZona(q, c)) { q.mete(it, null); break; }
    }
    for (const e of this.mundo.estantes.values()) e.sitios.forEach((s, i) => { if (!s.ok && (s.t += dt) > 10) { s.ok = true; e.pintar(i); } });
  }
  aCasa(it) { if (!it.casa) { it.malla.position.y = 0; it.quieto = true; return; } it.malla.position.copy(it.casa.p); it.malla.quaternion.copy(it.casa.q); it.v.set(0, 0, 0); it.quieto = true; it.tocado = false; it.t = 0; }
}
const COGE = { carta: 'carta', etiqueta: 'etiqueta', galleta: 'galleta-coge', jengibre: 'galleta-coge', horneada: 'galleta-coge', leche: 'leche', lena: 'lena', zanahoria: 'zanahoria', bola: 'bola', comida: 'zanahoria', gorro: 'gorro', martillo: 'martillo-coge', nieve: 'nieve', regalo: 'regalo', practica: 'regalo', vuelo: 'regalo' }, BLANDO = ['osito', 'conejo', 'pinguino', 'muneca'], METAL = ['camion', 'carro', 'tren', 'avion', 'helicoptero', 'robot', 'trompeta'];
const NOMBRES = { mini: 'El regalo diminuto', carta: 'Carta', galleta: 'Galleta', leche: 'Leche', jengibre: 'Galleta de jengibre', lena: 'Leña', zanahoria: 'Zanahoria', bola: 'Bola dorada', gorro: 'Tu gorro', etiqueta: 'Etiqueta', regalo: 'Regalo', martillo: 'Martillo', nieve: 'Bola de nieve' };
const _e = new T.Euler(), _e2 = new T.Euler();
