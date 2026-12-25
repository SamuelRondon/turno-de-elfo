// Sonido. La música se toca en el momento (villancicos de dominio público); los efectos y las voces son archivos propios (programa/sonidos.py y programa/voces.mjs).
import { DUR } from './voces.js';
import { clave } from './frases.js';
let ctx, maestro, musica, efectos, voces, ruido, sig = 0, tema = 0, bus = null;
// ---- archivos ----
const buf = {}, pide = {}, raiz = new URL('..', import.meta.url);
const carga = ruta => pide[ruta] ??= fetch(new URL(ruta, raiz)).then(r => { if (!r.ok) throw new Error(ruta); return r.arrayBuffer(); }).then(a => ctx.decodeAudioData(a)).then(b => buf[ruta] = b).catch(() => { delete pide[ruta]; });
const SONIDOS = 'campana campanita cascabel cascabel2 cascabel3 agarrar soltar golpe golpe-suave golpe-metal golpe-caja papel carta etiqueta morder beber leche lena bola gorro martillo-coge zanahoria galleta-coge regalo fuego palanca bien mal magia triunfo nieve diana golpeM prensa vapor crema apaga enciende viento martillo toque trueno rueda silbato inflar encoge crece domino cuerda chillido cohetes resorte caballo globo'.split(' ');
const JUG = 'camion carro tren avion cohete helicoptero osito conejo pinguino muneca castillo unicornio tambor guitarra trompeta robot rompecabezas patineta'.split(' ');
const NIVEL = { campana: 1.1, toque: 0.35, martillo: 0.45, cascabel: 0.4, cascabel2: 0.4, cascabel3: 0.4, agarrar: 0.5, soltar: 0.5, viento: 0.7, trueno: 1, mal: 0.7, 'j-camion': 0.7, 'j-robot': 0.7, 'j-carro': 0.7, rueda: 0.7, silbato: 0.6, chillido: 0.6 };
function toca(b, dest, v = 1, tono = 1) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = tono; g.gain.value = v; s.connect(g).connect(dest); s.start(); return { s, g }; }
const f = n => 440 * 2 ** ((n - 69) / 12);
// [nota MIDI, tiempos]; 0 = silencio
const TEMAS = [
  { bpm: 104, n: [[76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, .5], [76, 4], [77, 1], [77, 1], [77, 1.5], [77, .5], [77, 1], [76, 1], [76, 1], [76, .5], [76, .5], [76, 1], [74, 1], [74, 1], [76, 1], [74, 2], [79, 2], [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, .5], [76, 4], [77, 1], [77, 1], [77, 1.5], [77, .5], [77, 1], [76, 1], [76, 1], [76, .5], [76, .5], [79, 1], [79, 1], [77, 1], [74, 1], [72, 4]], b: [48, 48, 48, 48, 53, 48, 50, 55, 48, 48, 48, 48, 53, 48, 55, 48] },
  { bpm: 112, n: [[79, 1.5], [77, .5], [76, 1], [74, 1], [72, 1], [74, 1], [76, 1], [72, 1], [74, .5], [76, .5], [77, .5], [74, .5], [76, 1.5], [74, .5], [72, 1], [71, 1], [72, 2], [79, 1.5], [77, .5], [76, 1], [74, 1], [72, 1], [74, 1], [76, 1], [72, 1], [74, .5], [76, .5], [77, .5], [74, .5], [76, 1.5], [74, .5], [72, 1], [71, 1], [72, 2]], b: [48, 48, 55, 48, 48, 48, 55, 48] },
  { bpm: 72, n: [[79, 1.5], [81, .5], [79, 1], [76, 3], [79, 1.5], [81, .5], [79, 1], [76, 3], [86, 2], [86, 1], [83, 3], [84, 2], [84, 1], [79, 3], [81, 2], [81, 1], [84, 1.5], [83, .5], [81, 1], [79, 1.5], [81, .5], [79, 1], [76, 3]], b: [48, 48, 48, 48, 55, 55, 48, 48, 53, 53, 48, 48], c: 3 },
];
// Persecución: «En la gruta del rey de la montaña» (Grieg, dominio público). Cada vuelta va más rápido.
const _g = (s, L) => L.map(([n, d]) => [n + s, d]), _ga = [[71, .5], [73, .5], [74, .5], [76, .5], [78, .5], [74, .5], [78, 1], [77, .5], [73, .5], [77, 1], [76, .5], [72, .5], [76, 1], [71, .5], [73, .5], [74, .5], [76, .5], [78, .5], [74, .5], [78, .5], [83, .5], [81, .5], [78, .5], [74, .5], [78, .5], [81, 2]];
const GRUTA = { n: [..._ga, ..._g(7, _ga)], b: [47, 47, 47, 50, 54, 54, 54, 57], s: .12 }; let caza = 0;
export function persecucion(si) { if (!!caza === si) return; caza = si ? 1 : 0; otraCancion(); }
export function iniciar() {
  if (ctx) { ctx.resume(); return; }
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  maestro = ctx.createDynamicsCompressor(); maestro.connect(ctx.destination);
  musica = ctx.createGain(); musica.gain.value = 0.17; musica.connect(maestro);
  efectos = ctx.createGain(); efectos.gain.value = 0.6; efectos.connect(maestro); voces = ctx.createGain(); voces.connect(maestro);
  ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  sig = ctx.currentTime + 0.3; setInterval(programar, 200); volumen(ajustes.musica, ajustes.efectos); ctx.resume(); for (const n of SONIDOS) carga(`sonidos/${n}.ogg`); for (const n of JUG) carga(`sonidos/j-${n}.ogg`); for (let i = 0; i < 8; i++) carga(`sonidos/nota${i}.ogg`);
}
export function pausar(si) { if (ctx) si ? ctx.suspend() : ctx.resume(); }
function campana(n, t, dur, v, dest = musica) {
  for (const [m, a, k] of [[1, 1, 1], [2, .35, .7], [3.01, .22, .4], [5.4, .08, .2]]) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f(n) * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + dur * k + .25);
    o.connect(g).connect(dest); o.start(t); o.stop(t + dur * k + .3);
  }
}
function programar() {
  if (ctx.state !== 'running') return; if (sig < ctx.currentTime) sig = ctx.currentTime + .1;
  if (sig > ctx.currentTime + 1.5) return;
  const T = caza ? { ...GRUTA, bpm: Math.min(196, 122 + 16 * caza++) } : TEMAS[tema++ % TEMAS.length], q = 60 / T.bpm, C = T.c || 4; bus = ctx.createGain(); bus.connect(musica); let t = sig;
  for (const [n, d] of T.n) { if (n) campana(n, t, d * q + (T.s ?? .5), .5, bus); t += d * q; }
  T.b.forEach((b, i) => { const tt = sig + i * C * q; for (const [dn, dt] of [[0, 0], [7, 1], [12, 2], [7, 3]]) if (dt < C) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f(b + dn); g.gain.setValueAtTime(.28, tt + dt * q); g.gain.exponentialRampToValueAtTime(.001, tt + dt * q + q * .95); o.connect(g).connect(bus); o.start(tt + dt * q); o.stop(tt + dt * q + q); } });
  sig = t + (caza ? 0 : q * 2);
}
// Cambia de canción ya mismo (el gramófono).
export function otraCancion() { if (!ctx || !bus) return; bus.gain.setTargetAtTime(0, ctx.currentTime, 0.08); sig = ctx.currentTime + 0.5; programar(); }
function soplo(t, dur, frec, v, tipo = 'bandpass', Q = 1) {
  const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruido; s.loop = true; b.type = tipo; b.frequency.value = frec; b.Q.value = Q;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(b).connect(g).connect(efectos); s.start(t, Math.random() * .5); s.stop(t + dur);
}
function tono(t, a, b, dur, v, tipo = 'sine') { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + dur); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(efectos); o.start(t); o.stop(t + dur); }
function vocal(t, hz, dur, v, F1, F2) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz * 1.1, t); o.frequency.linearRampToValueAtTime(hz * .85, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03); g.gain.linearRampToValueAtTime(0, t + dur);
  for (const [fr, a] of [[F1, 1], [F2, .5]]) { const b = ctx.createBiquadFilter(), k = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = fr; b.Q.value = 6; k.gain.value = a * 3; o.connect(b).connect(k).connect(g); }
  g.connect(efectos); o.start(t); o.stop(t + dur + .02);
}
export const son = {
  agarrar: t => tono(t, 320, 620, .09, .3), soltar: t => tono(t, 260, 150, .1, .25), golpe: t => soplo(t, .12, 240, .5),
  bien: t => [72, 76, 79, 84].forEach((n, i) => campana(n, t + i * .07, .5, .28, efectos)),
  mal: t => { tono(t, 240, 190, .16, .3, 'triangle'); tono(t + .17, 190, 140, .25, .3, 'triangle'); },
  papel: t => { for (let i = 0; i < 6; i++) soplo(t + i * .08, .1, 2500 + Math.random() * 2500, .35); },
  palanca: t => { for (let i = 0; i < 6; i++) soplo(t + i * .06, .03, 1400, .6, 'bandpass', 6); campana(88, t + .4, .5, .3, efectos); },
  campana: t => { campana(67, t, 2.5, .6, efectos); campana(67, t + .6, 2.5, .6, efectos); campana(67, t + 1.2, 3, .6, efectos); },
  morder: t => { soplo(t, .08, 1800, .7); soplo(t + .13, .08, 1500, .6); soplo(t + .27, .1, 1300, .5); }, beber: t => { for (let i = 0; i < 3; i++) tono(t + i * .2, 220, 380, .12, .3); },
  fuego: t => { soplo(t, .9, 500, .7, 'lowpass'); }, magia: t => { for (let i = 0; i < 9; i++) campana(84 + [0, 2, 4, 7, 9, 12, 14, 16, 19][i], t + i * .06, .5, .16, efectos); },
  jojo: t => { for (let i = 0; i < 3; i++) { soplo(t + i * .33, .07, 900, .2); vocal(t + i * .33 + .04, 125 - i * 9, .24, .7, 450, 820); } },
  cascabel: t => soplo(t, .09, 7500, .25, 'bandpass', 8), viento: t => soplo(t, 2.2, 500, .3, 'lowpass'), martillo: (t, v) => tono(t, 1300, 900, .05, .16 * v, 'triangle'),
  toque: t => tono(t, 700, 900, .04, .1),
};
// Los que llevan melodía no cambian de tono al azar: sonarían desafinados.
const AFINADO = /^(nota\d|campan|bien$|mal$|magia$|triunfo$|enciende$|diana$|encoge$|crece$|globo$|j-(muneca|castillo|unicornio|guitarra|trompeta|tren|osito|robot)$)/;
const VAR = { cascabel: ['cascabel', 'cascabel2', 'cascabel3'] };
export function sonar(n, v = 1, tono = 1) { if (!ctx || ctx.state !== 'running') return; const q = VAR[n] ? VAR[n][Math.random() * VAR[n].length | 0] : n, b = buf[`sonidos/${q}.ogg`]; if (b) toca(b, efectos, v * (NIVEL[q] ?? 0.9), AFINADO.test(q) ? tono : tono * (0.97 + Math.random() * 0.06)); else son[n]?.(ctx.currentTime + .01, v); }
export function volumen(m, e) { if (ctx) { musica.gain.value = m * .17; efectos.gain.value = e * .6; voces.gain.value = Math.min(1, e) * 1.05; } }

// sens: mouse y giro suave · vel: caminar · giro: grados por toque (0 = suave) · borde: oscurecer al moverse
export const FABRICA = { musica: 1, efectos: 1, voz: true, sens: 1, vel: 1, giro: 30, borde: true, vibra: true, guia: false };
export const ajustes = { ...FABRICA };
// ---- voces ---- Cada frase es una grabación en español. Devuelve cuántos segundos hay que mostrar el subtítulo.
let habla = null, turnoV = 0;
export const hablando = () => !!habla;
export function voz(txt, quien = 'santa', v = 1) {
  const k = clave(quien, txt), d = DUR[k], leer = Math.max(2.5, txt.length * 0.065 + 1.2); callar(); if (!d) { if (globalThis.__faltan) globalThis.__faltan.push([quien, txt]); return leer; } if (!ajustes.voz || !ctx || ctx.state !== 'running') return leer;
  const yo = ++turnoV, ruta = `voces/${k}.ogg`; carga(ruta).then(b => { if (!b || yo !== turnoV) return; const q = habla = toca(b, voces, v); musica.gain.setTargetAtTime(0.045 * ajustes.musica, ctx.currentTime, 0.12); q.s.onended = () => { delete buf[ruta]; delete pide[ruta]; if (habla !== q) return; habla = null; musica.gain.setTargetAtTime(0.17 * ajustes.musica, ctx.currentTime, 0.5); }; });
  return d + 0.9;
}
export function callar() { turnoV++; if (!habla) return; const q = habla; habla = null; q.g.gain.setTargetAtTime(0, ctx.currentTime, 0.03); q.s.stop(ctx.currentTime + 0.15); musica.gain.setTargetAtTime(0.17 * ajustes.musica, ctx.currentTime, 0.4); }
// Trae antes de tiempo lo que se va a oír pronto, para que no haya espera.
export function prepara(L) { if (ctx && ajustes.voz) for (const [q, t] of L) { const k = clave(q, t); if (DUR[k]) fetch(new URL(`voces/${k}.ogg`, raiz)).catch(() => { }); } }
export function ajustar(o) { for (const k in FABRICA) if (typeof o?.[k] === typeof FABRICA[k] && !Number.isNaN(o[k])) ajustes[k] = o[k]; volumen(ajustes.musica, ajustes.efectos); if (!ajustes.voz) callar(); }
Object.assign(son, {
  risa: t => { for (let i = 0; i < 4; i++) vocal(t + i * .13, 430 + (i % 2) * 90, .1, .4, 500, 2300); }, apaga: t => tono(t, 420, 45, .9, .4, 'sawtooth'), enciende: t => { tono(t, 60, 520, .6, .3, 'sawtooth'); [72, 79, 84].forEach((n, i) => campana(n, t + .5 + i * .08, .6, .3, efectos)); },
  prensa: t => { soplo(t, .16, 180, .9, 'lowpass'); tono(t, 160, 70, .16, .5, 'square'); }, vapor: t => soplo(t, .7, 4200, .3, 'highpass'), nieve: t => soplo(t, .12, 1500, .7), golpeM: t => { tono(t, 1500, 700, .09, .4, 'triangle'); soplo(t, .05, 2500, .5); }, crema: t => soplo(t, .35, 700, .5, 'bandpass', 3),
});
