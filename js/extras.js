// Charla con Santa, tutorial de entrada y menú dentro del visor.
import * as T from 'three';
import { Panel, marco } from './panel.js';
import { Kit, matDin, renglones } from './kit.js';
import { regalo } from './juguetes.js';
import { CHARLA, SKINS, TURNOS, FERIA, ganado } from './datos.js';
import { sonar, ajustes, ajustar, FABRICA } from './audio.js';
import { frase } from './frases.js';
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
export const encima = p => { p.malla.material.depthTest = false; p.malla.material.depthWrite = false; return p; };
const titulo = (x, w, t, y = 104, s = 74) => { x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#ffe9a8'; x.font = `700 ${s}px Navidad, serif`; x.fillText(t, w / 2, y, w - 90); };

// ---------- preguntas a Santa ----------
export class Charla {
  constructor(j) { this.j = j; this.p = encima(new Panel(j.ctrl, j.escena, 1.2, 0.86)); this.i = 0; this.r = {}; this.hechas = 0; }
  pon() {
    const B = [0, 1, 2].map(k => { const n = (this.i + k) % CHARLA.length; return { id: 'preg' + k, x: 60, y: 140 + k * 142, w: 904, h: 124, s: 54, txt: CHARLA[n][0], act: () => this.preguntar(n) }; });
    B.push({ id: 'otras', x: 60, y: 580, w: 444, h: 100, s: 44, col: '#1f7a40', txt: 'Otras preguntas', act: () => { this.i = (this.i + 3) % CHARLA.length; this.pon(); } }, { id: 'ayuda', x: 520, y: 580, w: 444, h: 100, s: 44, col: '#8a5a14', txt: 'Ayúdame, Santa', act: () => { this.j.dice(frase('ayuda')); this.j.pedirAyuda(); } }); this.p.abrir((x, w, h) => { marco(x, w, h); titulo(x, w, 'Pregúntale a Santa'); }, B);
  }
  preguntar(n) { const R = CHARLA[n][1], k = this.r[n] = ((this.r[n] ?? -1) + 1) % R.length; this.hechas++; this.j.dice(R[k]); if (n === 11) { this.j.santa.gesto = 3; this.j.chispas(this.j.santa.g.position.clone().add(V(0, 2, 0)), 30, '#ff7fb5'); } this.i = (this.i + 1) % CHARLA.length; this.pon(); }
  act(h) {
    const j = this.j, s = j.santa, p = s.g.position, d = Math.hypot(h.x - p.x, h.z - p.z), puede = s.g.visible && !s.sentado && !s.meta && !j.ctrl.modal && !['menu', 'vestir', 'despedida', 'fin', 'vuelo', 'aterriza', 'duende'].includes(j.paso) && (j.paso !== 'tutorial' || j.tuto.habla);
    if (!puede || d > 3.9) { if (this.p.abierto) this.p.cerrar(); return; } if (!this.p.abierto) { if (d > 3.1) return; this.pon(); this.lugar = null; }
    if (!this.lugar || this.lugar.distanceTo(h) > 0.7) { this.lugar = h.clone(); const a = (h.x - p.x) / (d || 1), b = (h.z - p.z) / (d || 1), k = Math.min(1.25, d * 0.5); this.p.poner(V(p.x + a * k - b * 0.95, h.y - 0.12, p.z + b * k + a * 0.95), h); }
  }
}

// ---------- tutorial ----------
const ARO = V(7.4, 0, -22.6), PED = V(8.7, 0, -21), CAJ = V(6.5, 0, -20.7), SAN = [4.6, -25.2];
// Dibuja un mando de la Quest (o el teclado y mouse) con la parte que hay que usar en dorado.
function mando(x, cx, cy, zurdo, parte, t = 1) {
  x.save(); x.translate(cx, cy); x.scale(zurdo ? t : -t, t); x.lineWidth = 5; x.strokeStyle = '#2a1014'; const on = p => p === parte ? '#ffd34d' : '#cfd3dc'; x.fillStyle = '#f4f1ea'; x.beginPath(); x.roundRect(-34, 10, 62, 150, 30); x.fill(); x.stroke(); x.fillStyle = on('agarre'); x.beginPath(); x.roundRect(20, 50, 24, 62, 12); x.fill(); x.stroke(); x.fillStyle = on('gatillo'); x.beginPath(); x.roundRect(-20, -92, 52, 46, 18); x.fill(); x.stroke(); x.fillStyle = '#f4f1ea'; x.beginPath(); x.ellipse(0, -10, 72, 58, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = on('palanca'); x.beginPath(); x.arc(-18, -14, 25, 0, 7); x.fill(); x.stroke(); x.fillStyle = on('botones'); for (const [a, b] of [[32, 6], [38, -30]]) { x.beginPath(); x.arc(a, b, 12, 0, 7); x.fill(); x.stroke(); } x.restore();
}
function flechas(x, cx, cy, d) { x.fillStyle = '#ffd34d'; for (const [dx, dy] of d) { x.save(); x.translate(cx + dx * 128, cy + dy * 128); x.rotate(Math.atan2(dy, dx)); x.beginPath(); x.moveTo(26, 0); x.lineTo(-14, -24); x.lineTo(-14, 24); x.fill(); x.restore(); } }
function teclas(x, cx, cy, L) { x.textAlign = 'center'; x.textBaseline = 'middle'; for (const [t, dx, dy, w = 74] of L) { x.fillStyle = '#fff8ea'; x.beginPath(); x.roundRect(cx + dx - w / 2, cy + dy - 37, w, 74, 14); x.fill(); x.fillStyle = '#7a1620'; x.font = '46px Mano, cursive'; x.fillText(t, cx + dx, cy + dy + 2); } }
function raton(x, cx, cy, clic) { x.fillStyle = '#fff8ea'; x.beginPath(); x.roundRect(cx - 55, cy - 85, 110, 170, 55); x.fill(); if (clic) { x.fillStyle = '#ffd34d'; x.beginPath(); x.roundRect(cx - 55, cy - 85, 54, 76, [55, 0, 0, 0]); x.fill(); } x.strokeStyle = '#2a1014'; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, cy - 85); x.lineTo(cx, cy - 8); x.moveTo(cx - 55, cy - 8); x.lineTo(cx + 55, cy - 8); x.stroke(); }
export class Tutorial {
  constructor(j) {
    this.j = j; const c = j.ctrl; this.p = encima(new Panel(c, j.escena, 1.35, 0.95)); this.g = new T.Group(); this.g.visible = false; j.escena.add(this.g);
    this.aro = new T.Mesh(new T.RingGeometry(0.45, 0.62, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#7dffb0', transparent: true, opacity: 0.9, side: 2 })); this.aro.position.set(ARO.x, 0.05, ARO.z); this.g.add(this.aro);
    const k = new Kit(); for (const p of [PED, CAJ]) k.cyl('#a81722', [0.3, 0.36, 0.8], [p.x, 0.4, p.z], undefined, 0, 20).cyl('#f0b83a', [0.36, 0.36, 0.06], [p.x, 0.83, p.z], undefined, 0, 20).tor('#fff8ea', [0.34, 0.03], [p.x, 0.12, p.z], [PI / 2, 0, 0], 0, 20); const w = '#1f7a40'; for (const [a, b, u, v] of [[0.3, 0, 0.03, 0.6], [-0.3, 0, 0.03, 0.6], [0, 0.3, 0.6, 0.03], [0, -0.3, 0.6, 0.03]]) k.box(w, [u, 0.32, v], [CAJ.x + a, 1.02, CAJ.z + b]); k.box(w, [0.6, 0.02, 0.6], [CAJ.x, 0.87, CAJ.z]); this.g.add(new T.Mesh(k.geo(), matDin));
    c.zona('practica', V(CAJ.x, 1.2, CAJ.z), 0.55, i => i.tipo === 'practica', i => { c.quitar(i); this.puesto = true; j.premio(V(CAJ.x, 1.3, CAJ.z)); }, null, () => true);
  }
  get PASOS() {
    const c = this.j.ctrl, vr = c.vr, s = this.j.santa.g.position; return [
      { id: 'mirar', t: 'Mira a Papá Noel', d: vr ? 'Gira la cabeza hasta encontrarlo. ¡Es el grandote de rojo!' : 'Mueve el mouse hasta encontrarlo. ¡Es el grandote de rojo!', p: () => V(s.x, 4.9, s.z), ok: h => { const f = V(0, 0, -1).applyQuaternion(c.camara.getWorldQuaternion(new T.Quaternion())), q = V(s.x - h.x, 2.6 - h.y, s.z - h.z).normalize(); return f.dot(q) > 0.88; }, dib: (x, a, b) => vr ? titulo(x, a * 2, '¡Jo, jo, jo!', b, 90) : raton(x, a, b) },
      { id: 'caminar', t: 'Camina hasta el aro verde', d: vr ? 'Empuja hacia adelante la palanca IZQUIERDA.' : 'Usa las teclas W, A, S y D. Con Shift corres.', p: () => V(ARO.x, 1.1, ARO.z), ok: h => Math.hypot(h.x - ARO.x, h.z - ARO.z) < 0.75, dib: (x, a, b) => { if (vr) { mando(x, a, b, true, 'palanca'); flechas(x, a - 18, b - 14, [[0, -1]]); } else teclas(x, a, b, [['W', 0, -42], ['A', -84, 42], ['S', 0, 42], ['D', 84, 42]]); } },
      ...(vr ? [{ id: 'girar', t: 'Gira sin mover los pies', d: 'Empuja la palanca DERECHA hacia un lado.', p: () => null, ok: () => c.giros > this.g0, dib: (x, a, b) => { mando(x, a, b, false, 'palanca'); flechas(x, a, b, [[-1, 0], [1, 0]]); } },
        { id: 'saltar', t: 'Salta de un lugar a otro', d: 'Empuja la palanca DERECHA hacia adelante, apunta al suelo y suéltala.', p: () => null, ok: () => c.saltos > this.s0, dib: (x, a, b) => { mando(x, a, b, false, 'palanca'); flechas(x, a + 18, b - 14, [[0, -1]]); } }] : []),
      { id: 'tomar', t: 'Toma el regalo', d: vr ? 'Acerca la mano o apunta, y MANTÉN apretado el gatillo.' : 'Ponlo en el centro de la pantalla y haz clic.', p: () => V(PED.x, 1.75, PED.z), ok: () => c.manos.some(m => m.item?.tipo === 'practica'), dib: (x, a, b) => vr ? mando(x, a, b, false, 'gatillo') : raton(x, a, b, true) },
      { id: 'meter', t: 'Mételo en la caja verde', d: vr ? 'Llévalo al aro verde y suéltalo. ¡Así se trabaja aquí!' : 'Acércate, apunta a la caja y haz clic otra vez.', p: () => this.puesto ? null : c.manos.some(m => m.item?.tipo === 'practica') ? V(CAJ.x, 1.9, CAJ.z) : this.reg ? this.reg.malla.position.clone().add(V(0, 0.7, 0)) : null, ok: () => this.puesto, dib: (x, a, b) => vr ? mando(x, a, b, false, 'gatillo') : raton(x, a, b, true) },
      { id: 'hablar', t: 'Habla con Papá Noel', d: vr ? 'Acércate y toca o apunta a una pregunta.' : 'Acércate, apunta a una pregunta y haz clic.', p: () => V(s.x, 4.9, s.z), ok: () => this.j.charla.hechas > this.c0, dib: (x, a, b) => vr ? mando(x, a, b, false, 'gatillo') : raton(x, a, b, true) }];
  }
  abrir() { const j = this.j, c = j.ctrl; this.i = 0; this.puesto = false; this.lista = this.PASOS; this.vr = c.vr; this.g0 = c.giros; this.s0 = c.saltos; this.c0 = j.charla.hechas; this.g.visible = true; j.paso = 'tutorial'; j.tPaso = 0; j.santa.g.position.set(SAN[0], 0, SAN[1]); j.santa.meta = null; j.santa.ruta = null; this.reg = c.item('practica', regalo('#d3202c', '#ffd34d', 0.3, 0.26, 0.3).geo(), [PED.x, 0.87, PED.z], { alto: 0.3, radio: 0.2, datos: { nombre: 'Regalo de práctica' } }); j.dice(frase('tutorial')); this.lugar = null; this.espera = 0; this.pon(); }
  get habla() { return this.lista?.[this.i]?.id === 'hablar'; }
  get S() { return this.lista[this.i]; }
  pon() {
    const S = this.S, n = this.lista.length; this.p.abrir((x, w, h) => {
      marco(x, w, h); titulo(x, w, S.t, 118, 80); for (let i = 0; i < n; i++) { x.fillStyle = i < this.i ? '#6dff9a' : i === this.i ? '#ffd34d' : '#ffffff44'; x.beginPath(); x.arc(w / 2 + (i - (n - 1) / 2) * 46, 164, i === this.i ? 14 : 10, 0, 7); x.fill(); }
      S.dib(x, w / 2, 316); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff8ea'; x.font = '52px Mano, cursive'; renglones(x, S.d, w - 120).forEach((l, i) => x.fillText(l, w / 2, 520 + i * 58));
    }, [{ id: 'pasoSig', x: 90, y: 612, w: 400, h: 82, s: 40, txt: 'Saltar este paso', col: '#5c1119', act: () => this.sigue() }, { id: 'pasoFin', x: 534, y: 612, w: 400, h: 82, s: 40, txt: 'Ya sé jugar', col: '#1f7a40', act: () => this.fin() }]);
  }
  sigue() { sonar('bien'); if (++this.i >= this.lista.length) return this.fin(); const c = this.j.ctrl; this.g0 = c.giros; this.s0 = c.saltos; this.c0 = this.j.charla.hechas; this.espera = 0.5; if (this.S.id === 'meter' && this.puesto) this.i++; this.pon(); this.j.pinta(); }
  cerrar() { this.p.cerrar(); this.g.visible = false; this.j.ctrl.quitar(this.reg); this.reg = null; this.lista = null; }
  fin() { const j = this.j; this.cerrar(); j.recordar({ tutorial: 1 }); sonar('magia'); j.chispas(j.ctrl.cabeza().add(V(0, 0.4, 0)), 50); j.vestirse(); }
  act(t, dt, h) {
    if (this.vr !== this.j.ctrl.vr) { const id = this.S.id; this.lista = this.PASOS; this.vr = this.j.ctrl.vr; this.i = Math.max(0, this.lista.findIndex(p => p.id === id)); this.pon(); this.lugar = null; }
    this.aro.visible = this.S.id === 'caminar'; this.aro.scale.setScalar(1 + Math.sin(t * 4) * 0.08); if (this.espera > 0) this.espera -= dt; else if (this.j.tPaso > 1.5 && this.S.ok(h)) { this.sigue(); if (!this.lista) return; }
    // el panel te sigue sin estorbar: solo se mueve si lo dejas atrás
    const f = V(0, 0, -1).applyQuaternion(this.j.ctrl.camara.getWorldQuaternion(new T.Quaternion())); f.y = 0; f.normalize(); const p = this.p.malla.position, q = V(p.x - h.x, 0, p.z - h.z), d = q.length(); if (!this.lugar || d > 2.7 || d < 0.75 || q.normalize().dot(f) < 0.35) { this.lugar = f.applyAxisAngle(V(0, 1, 0), 0.5).multiplyScalar(1.75).add(h); this.lugar.y = h.y + 0.08; if (!this.puestoP) p.copy(this.lugar); this.puestoP = true; } p.lerp(this.lugar, Math.min(1, dt * 5)); this.p.poner(p.clone(), h);
  }
}

// ---------- menú dentro del visor (botón X) ----------
export class MenuVR {
  constructor(j, api) { this.j = j; this.api = api; this.p = encima(new Panel(j.ctrl, j.escena, 1.6, 1.15, 1200)); this.p.malla.renderOrder = 20; }
  alternar() { if (this.p.abierto) this.cerrar(); else if (!['menu', 'aterriza'].includes(this.j.paso) && this.j.ctrl.fMeta === 0) this.abrir(); }
  abrir() { const c = this.j.ctrl, h = c.cabeza(), f = V(0, 0, -1).applyQuaternion(c.camara.getWorldQuaternion(new T.Quaternion())); f.y = 0; f.normalize(); c.modal = true; this.principal(); this.p.poner(V(h.x + f.x * 1.45, h.y - 0.02, h.z + f.z * 1.45), h); sonar('magia'); }
  cerrar() { this.p.cerrar(); this.j.ctrl.modal = false; }
  pag(t, B, nota) { this.enAmigos = false; this.p.abrir((x, w, h) => { marco(x, w, h); titulo(x, w, t, 124, 96); if (nota) { x.fillStyle = '#ffe9d0'; x.font = '40px Mano, cursive'; x.fillText(nota, w / 2, 178, w - 100); } }, B); }
  volver() { return { id: 'volver', x: 400, y: 742, w: 400, h: 92, s: 50, txt: 'Volver', col: '#5c1119', act: () => this.principal() }; }
  principal() { const b = (id, i, txt, act, col) => ({ id, x: 80 + (i % 2) * 540, y: 176 + (i >> 1) * 158, w: 500, h: 138, s: 58, txt, act, col }), F = this.j.feria.dentro; this.pag('Turno de Elfo', [b('seguir', 0, 'Seguir jugando', () => this.cerrar(), '#1f7a40'), b('verTurnos', 1, 'Turnos', () => this.turnos()), b('verFeria', 2, 'Minijuegos', () => this.feria(), '#7a35b8'), b('verTrajes', 3, 'Personajes', () => this.trajes('elfo')), b('verAjustes', 4, 'Ajustes', () => this.ajustes()), b('verAmigos', 5, 'Con amigos', () => this.amigos(), '#2559c9'), ...(F ? [] : [b('repasar', 7, 'Repetir tutorial', () => { this.cerrar(); this.api.tutorial(); })]), b('salirVR', F ? 7 : 6, 'Salir de la VR', () => { this.cerrar(); this.api.salir(); }, '#5c1119'), ...(F ? [b('alTaller', 6, 'Volver al taller', () => { this.cerrar(); this.j.feria.abandonar(); }, '#1f7a40')] : [])]); }
  // ---------- salas ----------
  amigos() {
    const A = this.j.amigos, B = (id, x, y, w, txt, act, col) => ({ id, x, y, w, h: 110, s: 52, txt, act, col }); A.cambio = () => { this.j.amigos.alPintar?.(); if (this.p.abierto && this.enAmigos) this.amigos(); }; const on = A.enSala, T3 = A.todos;
    this.pag('Con amigos', on ? [B('salaReunir', 60, 610, 530, 'Reunir a todos aquí', () => { A.reunir(); this.cerrar(); }, '#1f7a40'), B('salaSalir', 610, 610, 530, 'Salir de la sala', () => A.salir(), '#5c1119'), this.volver()].filter(b => b.id !== 'salaReunir' || A.red.anfitrion) : [B('salaCrear', 100, 250, 1000, 'Crear una sala', () => A.crear(), '#1f7a40'), B('salaUnir', 100, 385, 1000, 'Tengo un código', () => this.teclado(''), '#2559c9'), B('salaNombre', 100, 520, 1000, `Mi nombre: ${A.miNombre} · cambiar`, () => A.otroNombre(), '#8a5a14'), this.volver()], on ? '' : A.estado || 'Hasta 4 jugadores. Se reparten las cartas y compiten en la feria.'); this.enAmigos = true;
    if (on) { const f = this.p.fondo; this.p.fondo = (x, w, h) => { f(x, w, h); x.textAlign = 'center'; x.fillStyle = '#ffe9d0'; x.font = '46px Mano, cursive'; x.fillText('Código para tus amigos', w / 2, 200); x.fillStyle = '#fff'; x.font = '700 150px Navidad, serif'; x.fillText(A.codigo.replace(/(...)/, '$1 '), w / 2, 345); x.font = '54px Mano, cursive'; T3.forEach((p, i) => { x.fillStyle = ['#ff9aa0', '#9fc0ff', '#8fe0ac', '#d3aaff'][p.id]; x.fillText('● ' + p.nombre + (p.yo ? ' (tú)' : ''), i % 2 ? 860 : 340, 440 + (i >> 1) * 80, 500); }); }; this.p.pintar(); }
  }
  teclado(c) { const A = this.j.amigos, pon = n => () => this.teclado((c + n).slice(0, 6)); this.pag(c.padEnd(6, '·').replace(/(...)/, '$1 '), [...[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => ({ id: 'num' + n, x: 90 + (i % 5) * 208, y: 210 + Math.floor(i / 5) * 160, w: 188, h: 140, s: 90, txt: String(n), act: pon(n) })), { id: 'numBorra', x: 90, y: 545, w: 400, h: 130, s: 58, txt: 'Borrar', col: '#8a5a14', act: () => this.teclado(c.slice(0, -1)) }, { id: 'numEntra', x: 510, y: 545, w: 600, h: 130, s: 64, txt: 'Entrar', col: '#1f7a40', off: c.length < 6, act: async () => { this.amigos(); if (await A.unir(c)) this.cerrar(); } }, { ...this.volver(), act: () => this.amigos() }]); }
  feria() { const D = this.j.progreso.feria || {}, si = this.j.feria.dentro || this.j.feria.puede(); this.pag('Minijuegos', [...Object.entries(FERIA).map(([id, F], i) => ({ id: 'feria-' + id, x: 100, y: 200 + i * 104, w: 1000, h: 92, s: 50, col: F.color, off: !si, txt: `${F.nombre}  ${'★'.repeat(D[id]?.e || 0)}${'☆'.repeat(3 - (D[id]?.e || 0))}  Récord: ${D[id]?.r || 0}`, act: () => { this.cerrar(); this.api.feria(id); } })), this.volver()], si ? '' : 'Termina lo que estás haciendo y vuelve a abrir este menú.'); }
  turnos() { const p = this.j.progreso; this.pag('Turnos', [...TURNOS.map((q, i) => ({ id: 'turno' + i, x: 60 + (i % 2) * 550, y: 172 + (i >> 1) * 112, w: 530, h: 98, s: 42, off: i > p.max, marca: i === this.j.turno, txt: i > p.max ? `${i + 1}. Cerrado` : `${i + 1}. ${q.nombre} ${'★'.repeat(p.estrellas[i] || 0)}`, act: () => { this.cerrar(); this.api.turno(i); } })), this.volver()]); }
  trajes(cual) { const L = Object.entries(SKINS[cual]), act = this.j.skinDe(cual); this.pag(cual === 'elfo' ? 'Tu traje' : 'El traje de Santa', [...L.map(([id, [n, pr, ganar, corto]], i) => ({ id: 'skin-' + id, x: 60 + (i % 2) * 550, y: 200 + (i >> 1) * 106, w: 530, h: 94, s: 44, off: ganar && !ganado(id, this.j.progreso), marca: act === id, col: pr ? '#8a5a14' : '#1f7a40', txt: ganar && !ganado(id, this.j.progreso) ? corto : pr ? `${n} · probar` : n, act: () => { this.j.ponerSkin(cual, id, pr); this.trajes(cual); } })), { id: 'otroTraje', x: 60, y: 742, w: 520, h: 92, s: 46, txt: cual === 'elfo' ? 'Trajes de Santa' : 'Mis trajes', act: () => this.trajes(cual === 'elfo' ? 'santa' : 'elfo') }, { ...this.volver(), x: 620, w: 520 }], 'Los que dicen «probar» duran un minuto. Pronto a la venta por 1 dólar.'); }
  ajustes() {
    const pon = o => { ajustar(o); this.j.recordar({ ajustes: { ...ajustes } }); this.ajustes(); }, vol = v => ['apagado', 'bajo', 'medio', 'alto'][Math.round(v * 3)], sn = v => v ? 'sí' : 'no', cerca = (L, v) => L.reduce((a, b, i) => Math.abs(b - v) < Math.abs(L[a] - v) ? i : a, 0);
    const rueda = (k, L, N) => { const i = cerca(L, ajustes[k]); return [N[i], () => pon({ [k]: L[(i + 1) % L.length] })]; }, sube = k => () => pon({ [k]: ((Math.round(ajustes[k] * 3) + 1) % 4) / 3 }), cambia = k => () => pon({ [k]: !ajustes[k] });
    const [nv, av] = rueda('vel', [0.6, 1, 1.4], ['lento', 'normal', 'rápido']), [ng, ag] = rueda('giro', [30, 45, 0], ['de a 30°', 'de a 45°', 'suave']), [ns, as] = rueda('sens', [0.6, 1, 1.5], ['baja', 'media', 'alta']);
    const L = [['musica', 'Música: ' + vol(ajustes.musica), sube('musica')], ['vel', 'Caminar: ' + nv, av], ['efectos', 'Efectos: ' + vol(ajustes.efectos), sube('efectos')], ['giro', 'Giro: ' + ng, ag], ['voz', 'Voces: ' + sn(ajustes.voz), cambia('voz')], ['sens', ajustes.giro ? 'Sensibilidad: con giro suave' : 'Sensibilidad: ' + ns, as], ['vibra', 'Vibración: ' + sn(ajustes.vibra), cambia('vibra')], ['borde', 'Menos mareo: ' + sn(ajustes.borde), cambia('borde')], ['guia', 'Flechas: ' + (ajustes.guia ? 'siempre' : 'turnos 1 y 2'), cambia('guia')]];
    this.pag('Ajustes', [...L.map(([id, txt, act], i) => ({ id, txt, act, x: 60 + (i % 2) * 550, y: 172 + (i >> 1) * 112, w: 530, h: 100, s: 46, off: id === 'sens' && ajustes.giro > 0 })), { id: 'fabrica', x: 60, y: 742, w: 520, h: 92, s: 46, txt: 'Restablecer', col: '#8a5a14', act: () => pon(FABRICA) }, { ...this.volver(), x: 620, w: 520 }]);
  }
}
