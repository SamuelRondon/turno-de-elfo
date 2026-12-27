// Jugar con amigos: se ven unos a otros, se reparten las cartas del turno, compiten en la feria y se tiran bolas de nieve.
import * as T from 'three';
import { Red } from './red.js';
import { Kit, matDin, lienzo } from './kit.js';
import { geoMano } from './personajes.js';
import { COSAS, regalo, geoJuguete } from './juguetes.js';
import { SKINS, FERIA, TURNOS, PAPELES, ALAS, COLORES } from './datos.js';
import { sonar } from './audio.js';
// Nombres cerrados, sin texto libre: nadie puede escribir algo feo ni dar su nombre real.
export const NOMBRES = ['Copito', 'Canela', 'Cascabel', 'Turrón', 'Pino', 'Jengibre', 'Bombón', 'Nube', 'Farolito', 'Estrella', 'Muérdago', 'Caramelo', 'Menta', 'Avellana', 'Escarcha', 'Polvorón', 'Chispa', 'Ponche', 'Bufanda', 'Vainilla', 'Campanita', 'Nuez', 'Guirnalda', 'Trineo'];
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), COLOR = ['#d3202c', '#2559c9', '#1f8a45', '#8a43cf'], red2 = v => Math.round(v * 1000) / 1000, pose = (p, q) => [p.x, p.y, p.z, q.x, q.y, q.z, q.w].map(red2);
const vale = a => Array.isArray(a) && a.length === 7 && a.every(n => typeof n === 'number' && Math.abs(n) < 2000), tres = a => Array.isArray(a) && a.length === 3 && a.every(n => typeof n === 'number' && Math.abs(n) < 2000);
// Lo que alguien lleva en la mano, dicho en pocas letras.
const FORMA = { galleta: 'galleta', horneada: 'galleta', jengibre: 'jengibre', leche: 'leche', lena: 'tronco', zanahoria: 'zanahoria', bola: 'bola', carta: 'carta', etiqueta: 'carta', nieve: 'bolaNieve', gorro: 'gorro', martillo: 'martillo' }, G = {};
const nombra = it => it.tipo === 'juguete' ? `j:${it.j}:${it.c}` : ['regalo', 'practica', 'vuelo', 'mini'].includes(it.tipo) ? 'r:' + it.tipo : it.tipo === 'comida' ? it.n === 'manzana' ? 'c:bola' : 'c:' + it.n : FORMA[it.tipo] ? 'c:' + FORMA[it.tipo] : 0;
const forma = k => { if (G[k]) return G[k]; const [a, b, c] = k.split(':'); if (a === 'j') return ALAS.some(x => x.juguetes.includes(b)) && COLORES[b]?.includes(c) ? G[k] = geoJuguete(b, c) : null; if (a === 'r') { const s = { regalo: 0.48, practica: 0.48, vuelo: 0.25, mini: 0.4 }[b]; return s ? G[k] = regalo('#d3202c', '#ffd34d', s, s * 0.87, s).geo() : null; } return a === 'c' && Object.values(FORMA).includes(b) ? G[k] = COSAS[b]().geo() : null; };

class Amigo {
  constructor(j, id) {
    this.j = j; this.id = id; this.g = new T.Group(); this.g.visible = false; j.escena.add(this.g); const R = j.reflejo; this.cab = R.cab.clone(true); this.cab.children.forEach(c => c.visible = true); this.cuerpo = new T.Mesh(R.ropa('verde'), matDin); this.manos = [0, 1].map(i => new T.Mesh(geoMano(!i, true, true, 'verde'), matDin)); this.arts = [0, 1].map(() => { const m = new T.Mesh(new T.BufferGeometry(), matDin); m.visible = false; m.k = 0; return m; });
    this.tex = lienzo(512, 128, () => { }); this.eti = new T.Mesh(new T.PlaneGeometry(0.62, 0.155), new T.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false })); this.eti.renderOrder = 6; this.g.add(this.cab, this.cuerpo, ...this.manos, ...this.arts, this.eti); this.skin = 'verde'; this.des = V(); this.nom = 0; this.s = null; this.nuevo = true;
  }
  vestir(k) { if (k === this.skin) return; this.skin = k; this.cuerpo.geometry.dispose(); this.cuerpo.geometry = this.j.reflejo.ropa(k); this.manos.forEach((m, i) => { m.geometry.dispose(); m.geometry = geoMano(!i, true, true, k); }); }
  rotulo(t) { if (t === this._t) return; this._t = t; this.tex.pintar((x, w, h) => { x.font = '64px Mano, cursive'; const a = Math.min(w - 10, x.measureText(t).width + 60); x.fillStyle = COLOR[this.id]; x.beginPath(); x.roundRect((w - a) / 2, 14, a, h - 28, 46); x.fill(); x.lineWidth = 6; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 3, w - 40); }); }
  recibe(s) {
    if (!vale(s.c) || typeof s.l !== 'string') return; if (this.s?.l !== s.l) this.nuevo = true; this.s = s; if (SKINS.elfo[s.t]) this.vestir(s.t); if (Number.isInteger(s.n) && NOMBRES[s.n]) this.nom = s.n; this.h = Math.max(0.7, Math.min(2.3, +s.h || 1.55));
    for (const i of [0, 1]) { const a = s.a?.[i], m = this.arts[i]; let k = 0; if (Array.isArray(a) && typeof a[0] === 'string' && vale(a[1])) { const g = forma(a[0]); if (g) { k = a[0]; if (m.k !== k) { m.geometry = g; m.nuevo = true; } m.dest = a[1]; } } m.k = k; m.visible = !!k; }
    const g = s.g; this.feria = Array.isArray(g) && FERIA[g[0]] ? { id: g[0], pts: Math.max(0, Math.min(999, g[1] | 0)), juega: g[2] === 1 } : null;
  }
  act(dt, yo, base, des, nombre) {
    const s = this.s; this.g.visible = !!s && s.l === yo; if (!this.g.visible) { this.nuevo = true; return; } const f = this.nuevo ? 1 : 1 - Math.exp(-dt * 15), q = _q, p = _p; this.nuevo = false; this.des.lerp(des, f === 1 ? 1 : Math.min(1, dt * 6)); this.g.position.copy(base).add(this.des);
    const lleva = (o, a, n) => { p.set(a[0], a[1], a[2]); q.set(a[3], a[4], a[5], a[6]).normalize(); const k = n || o.position.distanceToSquared(p) > 9 ? 1 : f; o.position.lerp(p, k); o.quaternion.slerp(q, k); };
    lleva(this.cab, s.c); const d = _d.set(0, 0, -1).applyQuaternion(this.cab.quaternion); this.cuerpo.position.copy(this.cab.position); if (Math.hypot(d.x, d.z) > 0.2) this.cuerpo.rotation.y = Math.atan2(-d.x, -d.z); this.cuerpo.scale.y = Math.max(0.5, this.h / 1.56);
    this.manos.forEach((m, i) => { const a = s.m?.[i]; if (vale(a)) lleva(m, a, !m.ok); else { p.set(i ? 0.27 : -0.27, -0.62 * this.cuerpo.scale.y, 0).applyAxisAngle(Y, this.cuerpo.rotation.y).add(this.cab.position); m.position.lerp(p, f); m.quaternion.slerp(q.setFromEuler(_e.set(-0.9, this.cuerpo.rotation.y, 0, 'YXZ')), f); } m.ok = vale(a); }); for (const m of this.arts) if (m.k) { lleva(m, m.dest, m.nuevo); m.nuevo = false; }
    const ojo = this.j.ctrl.cabeza(_o), en = _p.copy(this.cab.position).add(this.g.position), L = en.distanceTo(ojo); this.cab.visible = this.cuerpo.visible = L > 0.45; this.rotulo(nombre + (this.feria ? ` · ${this.feria.pts}` : '')); this.eti.position.copy(this.cab.position); this.eti.position.y += 0.52; this.eti.scale.setScalar(Math.max(1, Math.min(4, L * 0.3))); this.eti.lookAt(ojo);
  }
  quitar() { this.j.escena.remove(this.g); this.cuerpo.geometry.dispose(); this.manos.forEach(m => m.geometry.dispose()); this.eti.geometry.dispose(); this.eti.material.map.dispose(); this.eti.material.dispose(); }
}
const Y = V(0, 1, 0), _p = V(), _d = V(), _o = V(), _q = new T.Quaternion(), _e = new T.Euler(), CERO = V(), ASIENTO = [V(0.78, 0, -0.1), V(-0.62, 0.05, -2.1), V(0.62, 0.05, -2.1)];

export class Amigos {
  constructor(j) { this.j = j; j.amigos = this; this.lista = new Map(); this.red = null; this.yo = 0; this.estado = ''; this.bolas = []; this.eqs = new Map(); this.miTurno = null; this.tE = 0; this.nid = Math.random() * 1e6 | 0; j.ctrl.alTirar = it => this.tiro(it); if (!NOMBRES[j.progreso.nombre]) j.recordar({ nombre: Math.random() * NOMBRES.length | 0 }); }
  get enSala() { return !!this.red && !this.red.muerta && this.red.yo >= 0 && !this.creando; }
  get codigo() { return this.enSala ? this.red.codigo : ''; }
  get miNombre() { return this.nombre(this.yo); }
  // Si dos eligen el mismo nombre, el que llegó después lleva un 2.
  nombre(id) { const n = i => i === this.yo ? this.j.progreso.nombre : this.lista.get(i)?.nom ?? -1, m = n(id); let k = 1; for (let i = 0; i < id; i++) if ((i === this.yo || this.lista.has(i)) && n(i) === m) k++; return NOMBRES[m] + (k > 1 ? ' ' + k : ''); }
  otroNombre() { this.j.recordar({ nombre: (this.j.progreso.nombre + 1) % NOMBRES.length }); this.cambio?.(); }
  get todos() { return [this.yo, ...this.lista.keys()].sort().map(i => ({ id: i, yo: i === this.yo, nombre: this.nombre(i) })); }
  di(t) { this.estado = t; this.cambio?.(); }
  nueva() { return new Red({ entra: id => { this.lista.set(id, new Amigo(this.j, id)); this.red.enviarA(id, { k: 'sala', u: this.j.turno, f: this.j.feria.dentro }); sonar('magia'); this.cambio?.(); for (const q of this.eqs.values()) this.difunde(q); }, sale: id => this.salio(id), llega: (d, m) => { try { this.llega(d, m); } catch (e) { console.warn('amigos:', e.message); } }, cae: () => { this.vaciar(); this.di('Se cerró la sala.'); this.j.aviso('Se cerró la sala. Puedes seguir tú solo.'); } }); }
  async crear() { if (this.red) return; this.di('Creando la sala…'); this.creando = true; this.red = this.nueva(); try { await this.red.crear(); this.creando = false; this.yo = 0; this.adoptar(); this.di('Sala lista. Comparte el código.'); } catch (e) { this.creando = false; this.red.cerrar(); this.red = null; this.di(e.message); } }
  async unir(c) { if (this.red) return; c = String(c).replace(/\D/g, ''); if (c.length !== 6) return this.di('El código tiene 6 números.'); this.di('Buscando la sala…'); this.creando = true; const r = this.red = this.nueva(); try { this.yo = await r.unir(c); this.creando = false; this.miTurno = null; this.eqs.clear(); this.di('¡Estás dentro!'); return true; } catch (e) { this.creando = false; r.cerrar(); if (this.red === r) this.red = null; this.di(e.message); } }
  salir() { if (!this.red) return; this.red.cerrar(); this.vaciar(); this.di('Saliste de la sala.'); }
  vaciar() { for (const a of this.lista.values()) a.quitar(); this.lista.clear(); this.red = null; this.creando = false; const q = this.miTurno; /* el turno a medias se termina en solitario */ if (q && q.id == null) { this.miTurno = null; if (this.j.paso === 'espera') this.j.nuevaCarta(); } else if (q) { this.eqs.clear(); const e = { id: q.id, u: q.u, h: q.h || [], de: {}, m: new Set([0]), ocio: {} }; if (!q.libre && !e.h.some(x => x[0] === this.j.n)) e.de[0] = this.j.n; this.yo = 0; this.eqs.set(q.u, e); this.asigna(e); this.difunde(e); } this.yo = 0; }
  salio(id) { const a = this.lista.get(id); if (!a) return; const n = this.nombre(id); a.quitar(); this.lista.delete(id); for (const q of this.eqs.values()) this.baja(q, id); this.j.aviso(`${n} salió de la sala.`); this.cambio?.(); }
  lugar() { const j = this.j; return j.paso === 'menu' ? 'x' : j.feria.dentro ? 'f' : j.mini.dentro ? 'm' : j.ctrl.vuelo ? 'v' : 't'; }
  env(m, r, solo) { if (this.enSala) this.red.enviar(m, r, solo); }

  // ---------- cartas repartidas ---------- (decide quien creó la sala; los demás obedecen el estado que reciben)
  // Un equipo por turno: { id, u: turno, h: [[carta, papel]…] hechas, de: { jugador: carta }, m: miembros }
  adoptar() { const j = this.j; if (!['carta', 'buscar', 'apagon', 'reparar', 'papel', 'lazo', 'etiqueta', 'duende', 'trineo'].includes(j.paso)) { this.miTurno = null; return; } const q = { id: ++this.nid, u: j.turno, h: Array.from({ length: j.n }, (_, i) => [i, i % 4]), de: { 0: j.n }, m: new Set([0]), ocio: {} }; this.eqs.set(q.u, q); this.miTurno = { u: q.u, id: q.id, h: q.h, libre: false }; }
  // Lo llama el juego al empezar un turno. Devuelve true si las cartas las reparte la sala.
  empieza(u) { if (!this.enSala) { this.miTurno = null; this.eqs.clear(); return false; } this.miTurno = { u, id: null, h: [], libre: true }; if (this.red.anfitrion) this.entra(0, u); else this.env({ k: 'entro', u }, false, true); return true; }
  deja() { if (!this.miTurno) return; this.miTurno = null; if (this.red && !this.red.anfitrion) this.env({ k: 'salgo' }, false, true); else for (const q of this.eqs.values()) this.baja(q, 0); }
  get reparte() { return this.miTurno?.id != null || this.miTurno && this.enSala; }
  entra(id, u) { for (const q of this.eqs.values()) if (q.u !== u || q.h.length >= TURNOS[u].cartas.length) this.baja(q, id); let q = this.eqs.get(u); if (!q || q.h.length >= TURNOS[u].cartas.length || !q.m.size) { q = { id: ++this.nid, u, h: [], de: {}, m: new Set(), ocio: {} }; this.eqs.set(u, q); } q.m.add(id); this.asigna(q); this.difunde(q); }
  baja(q, id) { if (!q.m.delete(id)) return; delete q.de[id]; this.asigna(q); this.difunde(q); }
  asigna(q) { const N = TURNOS[q.u].cartas.length; for (const m of q.m) { if (q.de[m] !== undefined) continue; for (let n = 0; n < N; n++) if (!q.h.some(x => x[0] === n) && !Object.values(q.de).includes(n)) { q.de[m] = n; break; } if (q.de[m] === undefined) q.ocio[m] ??= performance.now(); else delete q.ocio[m]; } }
  hizo(q, id, n, pap) { if (q.de[id] === n) delete q.de[id]; if (!q.h.some(x => x[0] === n)) q.h.push([n, pap]); this.asigna(q); this.difunde(q); }
  difunde(q) { const m = { k: 'eq', u: q.u, id: q.id, h: q.h, d: q.de, m: [...q.m] }; this.env(m); this.equipo(m); }
  entregue(n, pap) { const t = this.miTurno; t.libre = true; if (this.red && !this.red.anfitrion) this.env({ k: 'hecha', u: t.u, n, p: pap }, false, true); else { const q = this.eqs.get(t.u); if (q) this.hizo(q, this.yo, n, pap); } }
  equipo(e) {
    const t = this.miTurno, j = this.j; if (!t || e.u !== t.u || !e.m.includes(this.yo) || t.id != null && t.id !== e.id) return; const N = TURNOS[e.u].cartas.length, h = e.h.filter(x => x[0] >= 0 && x[0] < N), antes = t.h.length; t.id = e.id; t.h = h;
    if (h.length !== j.entregados || j.trineo.carga.children.length !== h.length) { j.cargaDe(h); if (h.length > antes && !t.libre) { sonar('cascabel'); j.aviso(`¡Otro regalo al saco! ${h.length} de ${N}`); } }
    if (!t.libre) return; if (j.feria.dentro) { t.pend = e; return; } t.pend = null; const n = e.d[this.yo]; if (Number.isInteger(n) && n >= 0 && n < N) { t.libre = false; j.n = n; j.nuevaCarta(); } else if (h.length >= N) { t.libre = false; j.n = N - 1; j.trasCartas(); } else if (j.paso !== 'espera') { j.paso = 'espera'; j.tPaso = 0; j.ctrl.quitar(j.carta); j.pinta(); }
  }
  // Recado y campana valen para todo el equipo.
  avisa(que) { const t = this.miTurno; if (t?.id != null && !t[que]) { t[que] = true; this.env({ k: 'ya', q: que, id: t.id }); } }
  ya(que) { return !!this.miTurno?.[que]; }

  // ---------- mensajes ----------
  llega(d, m) {
    if (d === this.yo) return; let a = this.lista.get(d); if (!a && Number.isInteger(d) && d >= 0 && d < 4) { a = new Amigo(this.j, d); this.lista.set(d, a); this.cambio?.(); } if (!a) return; const j = this.j, jefe = this.red?.anfitrion, t = this.miTurno;
    switch (m.k) {
      case 's': { const n = a.nom; a.recibe(m); if (a.nom !== n || !a.visto) { if (!a.visto && jefe) j.aviso(`¡${this.nombre(d)} entró a la sala!`); a.visto = true; this.cambio?.(); } return; }
      case 'sala': if (d === 0 && TURNOS[m.u]) this.alEntrar?.(m.u, !!m.f); return;
      case 'entro': if (jefe && TURNOS[m.u]) this.entra(d, m.u); return;
      case 'salgo': if (jefe) for (const q of this.eqs.values()) this.baja(q, d); return;
      case 'hecha': { const q = jefe && this.eqs.get(m.u); if (q && q.m.has(d) && Number.isInteger(m.n) && m.n >= 0 && m.n < TURNOS[q.u].cartas.length) this.hizo(q, d, m.n, (m.p | 0) & 3); return; }
      case 'eq': if (d === 0 && Array.isArray(m.h) && Array.isArray(m.m) && m.d && TURNOS[m.u]) this.equipo(m); return;
      case 'ya': if (t?.id != null && m.id === t.id && (m.q === 'recado' || m.q === 'campana')) { t[m.q] = true; if (m.q === 'recado' && j.paso === 'recado') { j.recado(j.T.recado); j.subtitulo = `${this.nombre(d)} ayudó a Santa. ${j.subtitulo}`; } else if (m.q === 'campana' && j.paso === 'campana') j.tocarCampana(); } return;
      case 'reto': { const F = j.feria, e = F.dentro && F.puestos.find(e => e.id === m.f); if (e && ['plaza', 'fin'].includes(F.fase)) { F.empezar(e, true); j.aviso(`¡${this.nombre(d)} te reta a «${FERIA[e.id].nombre}»!`); } return; }
      case 'ven': if (d === 0 && TURNOS[m.u]) { j.aviso(`${this.nombre(d)} reúne a todos.`); this.alEntrar?.(m.u, false); } return;
      case 'bola': if (tres(m.p) && tres(m.v) && a.s?.l === this.lugar()) this.bola(d, m.p, m.v); return;
      case 'dio': if (m.a === this.yo) { sonar('diana', 0.8); j.aviso(`¡Le diste a ${this.nombre(d)}!`); } return;
    }
  }
  reunir() { if (this.red?.anfitrion && this.j.paso !== 'menu') this.env({ k: 'ven', u: this.j.turno }); }

  // ---------- bolas de nieve ----------
  tiro(it) { const l = this.lugar(); if (it.tipo !== 'nieve' || !this.enSala || !(l === 't' || l === 'f' && this.j.feria.fase === 'plaza')) return; this.env({ k: 'bola', p: it.malla.position.toArray().map(red2), v: it.v.toArray().map(red2) }); }
  bola(de, p, v) { if (this.bolas.length > 11) return; const m = new T.Mesh(G['c:bolaNieve'] ||= COSAS.bolaNieve().geo(), matDin); m.position.set(...p); this.j.escena.add(m); this.bolas.push({ m, v: V(...v).clampLength(0, 25), de, t: 0 }); }
  actBolas(dt, h) { for (const b of [...this.bolas]) { b.t += dt; b.v.y -= 9.8 * dt; const p = b.m.position, a = p.clone(); p.addScaledVector(b.v, dt); const L = new T.Line3(a, p), d = c => L.closestPointToPoint(c, true, V()).distanceTo(c), da = d(h) < 0.3 || d(h.clone().add(V(0, -0.55, 0))) < 0.36; if (da) { sonar('golpe-suave'); this.j.chispas(da ? p : h, 24, '#ffffff'); this.j.ctrl.manos.forEach(m => this.j.ctrl.vibrar(m, 0.7, 90)); this.j.aviso(`¡${this.nombre(b.de)} te dio con la nieve!`); this.env({ k: 'dio', a: b.de }); } if (da || p.y < 0.05 || b.t > 4) { if (!da) this.j.chispas(p, 6, '#ffffff'); this.j.escena.remove(b.m); this.bolas.splice(this.bolas.indexOf(b), 1); } } }

  // ---------- competencia en la feria ----------
  reto(f, retado) { this.ronda = this.rivales = this.ult = null; if (this.enSala && !retado) this.env({ k: 'reto', f }); }
  finReto(id, pts) { this.ult = { id, pts }; if (this.rivales?.size) this.ronda = { id, pts, t: 0, r: this.rivales }; this.rivales = null; }
  actReto(dt) {
    const F = this.j.feria, id = F.dentro && ['cuenta', 'juega'].includes(F.fase) ? F.juego?.id : null; if (id) { this.rivales ??= new Map(); for (const [k, a] of this.lista) if (a.s?.l === 'f' && a.feria?.id === id && a.feria.juega) this.rivales.set(k, 0); } else if (!this.ronda) this.rivales = null;
    const R = this.ronda; if (!R) return; if (!F.dentro || F.fase !== 'fin') { this.ronda = null; return; } R.t += dt; let falta = false; for (const k of R.r.keys()) { const a = this.lista.get(k); if (!a) { R.r.delete(k); continue; } if (a.feria?.id === R.id) { R.r.set(k, a.feria.pts); if (a.feria.juega) falta = true; } } if (R.t < 3.2 || falta && R.t < 90) return; this.ronda = null; if (!R.r.size) return;
    const L = [[this.yo, R.pts], ...R.r].sort((a, b) => b[1] - a[1]), gano = L[0][1] === R.pts, emp = L.filter(x => x[1] === L[0][1]).length > 1; sonar(gano ? 'triunfo' : 'bien'); if (gano && !emp) this.j.chispas(this.j.ctrl.cabeza().add(V(0, 0.6, 0)), 60); this.podio = (emp && gano ? '¡Empate! ' : gano ? '¡Ganaste! ' : `¡Ganó ${this.nombre(L[0][0])}! `) + L.map(([k, p], i) => `${i + 1}.º ${k === this.yo ? 'tú' : this.nombre(k)} ${p}`).join(' · '); this.j.aviso(this.podio); this.j.tSub = 8;
  }

  // ---------- cada cuadro ----------
  // En la plaza de la feria sale nieve de la nada: aprieta la mano vacía (F en la PC) y a tirar.
  bolaPC() { const c = this.j.ctrl, m = c.manos[1], l = this.lugar(); if (!this.enSala || c.vr || m.item || !(l === 't' || l === 'f' && this.j.feria.fase === 'plaza')) return false; this.nieve(m); return true; }
  nieve(m) { const c = this.j.ctrl, it = c.item('nieve', (G['c:bolaNieve'] ||= COSAS.bolaNieve().geo()).clone(), m.pos.toArray(), { alto: 0.15, radio: 0.09, casa: false }); it.mia = true; c.agarrar(m, it); }
  act(t, dt) {
    if (this.miTurno?.pend && !this.j.feria.dentro && this.j.ctrl.fMeta === 0) this.equipo(this.miTurno.pend);
    for (const i of [...this.j.ctrl.items]) if (i.mia && i.quieto && !i.mano) { this.j.ctrl.quitar(i); i.malla.geometry.dispose(); }
    if (!this.enSala) return; const j = this.j, c = j.ctrl, l = this.lugar(), base = l === 'v' ? j.trineo.g.position : CERO, h = c.cabeza(V());
    if ((this.tE -= dt) <= 0) {
      this.tE = 1 / 15; const F = j.feria, q = c.camara.getWorldQuaternion(new T.Quaternion()), P = (p, r) => pose(_p.copy(p).sub(base), r), g = F.dentro && F.juego && ['cuenta', 'juega'].includes(F.fase) ? [F.juego.id, F.pts, 1] : F.dentro && F.fase === 'fin' && this.ult ? [this.ult.id, this.ult.pts, 0] : 0;
      this.red.enviar({ k: 's', l, c: P(h, q), h: red2(c.vr ? c.camara.position.y + c.alturaExtra : 1.55), m: c.manos.map(m => m.activa ? P(m.pos, m.quat) : 0), a: c.manos.map(m => { const k = m.item && !m.item.fuera && nombra(m.item); return k ? [k, P(m.item.malla.position, m.item.malla.quaternion)] : 0; }), t: j.skinDe('elfo'), n: j.progreso.nombre, g }, true);
      if (this.red.anfitrion) for (const e of this.eqs.values()) for (const k in e.ocio) if (performance.now() - e.ocio[k] > 60000 && e.m.has(+k) && e.de[k] === undefined) { const n = Object.values(e.de)[0]; delete e.ocio[k]; if (n !== undefined) { e.de[k] = n; this.difunde(e); } } /* si alguien se queda parado, otro toma su carta */
    }
    // En el trineo cada quien tiene su asiento y en la feria cada quien su lado; así nadie queda encima de nadie.
    let i = 0; for (const [id, a] of [...this.lista].sort((x, y) => x[0] - y[0])) { let des = CERO; const F = j.feria; if (l === 'v') des = ASIENTO[i]; else if (l === 'f' && a.feria?.juega && F.juego?.id === a.feria.id) { const y = F.juego.yaw; des = _d2.set(Math.cos(y), 0, -Math.sin(y)).multiplyScalar([1.35, -1.35, 2.4][i]); } a.act(dt, l, base, des, this.nombre(id)); i++; }
    if (l === 'f' && j.feria.fase === 'plaza' && c.vr && !c.modal && this.lista.size) for (const m of c.manos) if (m.activa && m.press && !m.antes && !m.item && !m.jala && !c.buscar(m)) this.nieve(m);
    this.actBolas(dt, h); this.actReto(dt);
  }
}
const _d2 = V();
