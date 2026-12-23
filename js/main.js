import * as T from 'three';
import { crearMundo, LUG } from './mundo.js';
import { Santa, Elfos, Trineo, Reflejo } from './personajes.js';
import { Control } from './control.js';
import { Juego, progreso } from './juego.js';
import { TURNOS, ALAS, SKINS } from './datos.js';
import { MenuVR } from './extras.js';
import { Vitrina, dibujos } from './vitrina.js';
import * as audio from './audio.js';

const $ = s => document.querySelector(s), arg = new URLSearchParams(location.search);
async function arrancar() {
  if (arg.has('emu')) { // solo para pruebas en la PC: simula una Quest 3
    await new Promise(r => { const s = document.createElement('script'); s.src = '/pruebas/iwer.min.js'; s.onload = r; s.onerror = r; document.head.append(s); });
    if (window.IWER) { const d = new IWER.XRDevice(IWER.metaQuest3); d.installRuntime({ forceInstall: true }); window.visor = d; }
  }
  await Promise.all([document.fonts.load('700 40px Navidad', 'Año'), document.fonts.load('40px Mano', 'Año')]).catch(() => { });
  const renderer = new T.WebGLRenderer({ canvas: $('#c'), antialias: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor'); renderer.xr.setFoveation(1); renderer.info.autoReset = false; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const escena = new T.Scene(), cam = new T.PerspectiveCamera(72, 1, 0.05, 800); escena.add(new T.HemisphereLight('#ffe2bd', '#6a3a34', 1.9)); const sol = new T.DirectionalLight('#ffc98a', 2.1); sol.position.set(3, 8, -5); escena.add(sol);
  const mundo = crearMundo(escena), ctrl = new Control(renderer, escena, cam, mundo), santa = new Santa(), elfos = new Elfos(mundo.grupo), trineo = new Trineo(), reflejo = new Reflejo(mundo.grupo, 12.05);
  const juego = new Juego(escena, ctrl, mundo, santa, trineo, reflejo); const luzAldea = v => { sol.color.set(v ? '#ffd9a8' : '#a8c4ff'); }; juego.extras = luzAldea; juego.elfos = elfos; audio.ajustar(progreso.ajustes);
  const pr = renderer.getPixelRatio(); juego.dibujos = dibujos(renderer); renderer.setPixelRatio(pr); const vitrina = new Vitrina(escena, juego, cam, ctrl.rig); if (progreso.skin.santa) santa.vestir(progreso.skin.santa);
  juego.hud = d => { $('#obj').textContent = d.objetivo; $('#det').textContent = d.detalle; $('#pro').textContent = d.progreso; $('#sub').textContent = d.sub; $('#sub').hidden = !d.sub; }; ctrl.tecla = k => juego.usarTecla(k);
  // en equipos flojos se baja la nitidez hasta que el juego vaya fluido
  let nitidez = 1, flojo = 0; const nitido = () => renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5) * nitidez);
  const tam = () => { if (renderer.xr.isPresenting) return; nitido(); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', tam); tam();

  mundo.fotografiar(renderer);
  // menú
  let turno = progreso.max; const lista = $('#turnos'); const pinta = () => { lista.innerHTML = ''; TURNOS.forEach((x, i) => { const b = document.createElement('button'), e = progreso.estrellas[i] || 0; b.type = 'button'; b.disabled = i > progreso.max; b.setAttribute('aria-pressed', i === turno); b.innerHTML = `<b>${i + 1}</b><span>${x.nombre}</span><i aria-label="${e} estrellas">${'★'.repeat(e)}${'☆'.repeat(3 - e)}</i><small>${i > progreso.max ? 'Cerrado' : x.nuevo}</small>`; b.onclick = () => { turno = i; pinta(); }; lista.append(b); }); }; pinta();
  const jugar = () => { finPaseo(); pestana('jugar'); document.body.classList.add('jugando'); audio.iniciar(); if (juego.paso === 'menu' || turno !== juego.turno) { juego.limpiar(); juego.empezar(turno); return true; } };
  const enPausa = () => juego.paso !== 'menu' && !renderer.xr.isPresenting && !document.body.classList.contains('jugando');
  const abrirMenu = () => { if (juego.paso === 'menu' || renderer.xr.isPresenting) return; document.body.classList.remove('jugando'); audio.callar(); if (document.pointerLockElement) document.exitPointerLock(); ctrl.teclas = {}; ctrl.clic = 0; turno = juego.turno; pinta(); $('#ver').hidden = true; $('#pc').textContent = 'Seguir en la PC'; if (!bVR.disabled) bVR.textContent = 'Seguir en VR'; };
  document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) { ctrl.sinCaptura = false; $('#tec').textContent = 'WASD: caminar · Shift: correr · Mouse: mirar · Clic: tomar y soltar · E: comer · Esc: menú'; } else if (document.body.classList.contains('jugando') && !renderer.xr.isPresenting) abrirMenu(); }); addEventListener('keydown', e => { if (e.code === 'KeyM' && document.body.classList.contains('jugando')) abrirMenu(); });
  $('#pc').onclick = () => { jugar(); const sin = () => { ctrl.sinCaptura = true; $('#tec').textContent = 'WASD: caminar · Shift: correr · Botón derecho + arrastrar o flechas: mirar · Clic: tomar y soltar · E: comer · M: menú'; }; try { const p = $('#c').requestPointerLock(); p?.catch?.(sin); } catch { sin(); } };
  const bVR = $('#vr'), nota = $('#nota'); let hay = false; try { hay = await navigator.xr?.isSessionSupported('immersive-vr'); } catch { }
  bVR.disabled = !hay; if (!hay) nota.textContent = navigator.xr ? 'Para jugar en VR, abre esta página en el navegador de tu Meta Quest. En la PC puedes jugar con teclado y mouse.' : 'La realidad virtual necesita una dirección segura (https). Aquí puedes jugar con teclado y mouse.'; else nota.textContent = 'Ponte el visor, toma los mandos y deja libre un espacio a tu alrededor.';
  bVR.onclick = async () => { bVR.disabled = true; try { audio.iniciar(); renderer.xr.setFramebufferScaleFactor(progreso.escalaVR || 1); const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking', 'layers'] }); s.addEventListener('end', () => { bVR.disabled = false; menuVR.cerrar(); const h = ctrl.cabeza(); cam.position.set(0, 1.55, 0); ctrl.rig.rotation.y = 0; if (!ctrl.vuelo) ctrl.rig.position.set(h.x, 0, h.z); tam(); esperaVR = 0; setTimeout(() => { tam(); abrirMenu(); }, 0); }); s.addEventListener('visibilitychange', () => audio.pausar(s.visibilityState === 'hidden')); await renderer.xr.setSession(s); esperaVR = 12; } catch (e) { bVR.disabled = false; nota.textContent = 'No se pudo entrar en VR: ' + e.message; } };
  document.addEventListener('visibilitychange', () => { if (!renderer.xr.isPresenting) audio.pausar(document.hidden); });

  // programa de PC (Electron): sin botón de VR y con botón para salir
  if (/Electron/.test(navigator.userAgent)) { bVR.hidden = true; $('#cerrar').hidden = false; $('#cerrar').onclick = () => close(); nota.textContent = 'F11: pantalla completa o ventana.'; }

  // pestañas del menú
  const pestana = id => { document.querySelectorAll('[role=tab]').forEach(b => { const si = b.dataset.p === id; b.setAttribute('aria-selected', si); b.tabIndex = si ? 0 : -1; $('#p-' + b.dataset.p).hidden = !si; }); if (id === 'ajustes') verAj(); if (id === 'trajes') { vitrina.abrir(); trajes(); } else vitrina.cerrar(); };
  const TABS = [...document.querySelectorAll('[role=tab]')]; TABS.forEach((b, i) => { b.onclick = () => pestana(b.dataset.p); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = TABS[(i + d + TABS.length) % TABS.length]; n.focus(); pestana(n.dataset.p); } }; });
  // Único punto de venta. No cobra nada: antes hay que conectar una tienda (Meta Horizon Store o pasarela web) con la cuenta del dueño.
  const comprar = (cual, id) => { $('#aviso-traje').textContent = `«${SKINS[cual][id][0]}» se podrá comprar muy pronto por US$1. Por ahora puedes probártelo gratis aquí.`; };
  const trajes = () => { for (const cual of ['elfo', 'santa']) { const c = $('#t-' + cual); c.innerHTML = ''; for (const [id, [n, precio]] of Object.entries(SKINS[cual])) { const b = document.createElement('button'); b.type = 'button'; b.dataset.skin = id; b.setAttribute('aria-pressed', juego.skinDe(cual) === id); b.innerHTML = `<i class="m m-${id}"></i><span>${n}</span><small>${precio ? 'US$1' : 'Gratis'}</small>`; b.onclick = () => { audio.iniciar(); juego.ponerSkin(cual, id, precio); if (precio) comprar(cual, id); else $('#aviso-traje').textContent = `«${n}» puesto.`; trajes(); }; c.append(b); } } };
  // ajustes: cada control lleva en data-a el nombre del ajuste
  const AJ = [...document.querySelectorAll('[data-a]')], verAj = () => { for (const e of AJ) { const v = audio.ajustes[e.dataset.a]; if (e.type === 'checkbox') e.checked = v; else if (e.type === 'range') { e.value = Math.round(v * 100); e.nextElementSibling.textContent = e.value + ' %'; } else e.value = v; } };
  const ponAj = o => { audio.iniciar(); audio.ajustar(o); juego.recordar({ ajustes: { ...audio.ajustes } }); verAj(); };
  for (const e of AJ) { const k = e.dataset.a; e.oninput = () => ponAj({ [k]: e.type === 'checkbox' ? e.checked : e.type === 'range' ? e.value / 100 : +e.value }); if (k === 'efectos') e.onchange = () => audio.sonar('bien'); } $('#a-fabrica').onclick = () => ponAj(audio.FABRICA);
  const tutorial = () => { progreso.tutorial = 0; turno = juego.paso === 'menu' ? turno : juego.turno; juego.limpiar(); juego.empezar(turno); }; $('#repasar').onclick = () => { progreso.tutorial = 0; juego.limpiar(); juego.paso = 'menu'; $('#pc').click(); };
  const menuVR = new MenuVR(juego, { tutorial: () => ctrl.fundir(tutorial), salir: () => renderer.xr.getSession()?.end(), turno: i => ctrl.fundir(() => { turno = i; juego.limpiar(); juego.empezar(i); }) }); ctrl.alMenu = () => menuVR.alternar();

  // Paseo: la cámara recorre el taller sola (solo en pantalla, no en el visor).
  const RUTA = [[[3, 4, 62], [0, 6, 32]], [[1, 3.6, 46], [0, 5, 20]], [[4.6, 3, 33], [0, 1.6, 25]], [[5.2, 3, 21], [-3, 2.4, 25]], [[4, 3.4, 15], [0, 5.5, 0]], [[-6.6, 2.6, 10], [-11, 1.4, 14]], [[-8, 2.6, 4], [-2, 5, -2]], [[-12, 2.6, 0], [-30, 2.6, 2]], [[-20, 2.6, 0], [-31, 3, 4.6]], [[-12, 3, -1], [-3, 4, -14]], [[-6.4, 2.6, -11], [-6, 2.4, -28]], [[-3.4, 2.3, -20], [-1.2, 2.6, -28]], [[0.6, 2.7, -23.4], [-0.5, 2.9, -29]], [[-3.6, 4, -18.5], [-1, 3.4, -26]], [[-5, 7.5, -22], [0, 5, 0]], [[0, 11, -28], [0, 3.6, 4]]], SEG = 2.7;
  const curva = i => new T.CatmullRomCurve3(RUTA.map(p => new T.Vector3(...p[i])), false, 'centripetal'), cP = curva(0), cM = curva(1), vM = new T.Vector3(); let paseo = -1; const finPaseo = () => { if (paseo < 0) return; paseo = -1; document.body.classList.remove('paseando'); cam.position.set(0, 1.55, 0); cam.rotation.set(0, 0, 0); };
  $('#ver').onclick = e => { e.stopPropagation(); vitrina.cerrar(); audio.iniciar(); paseo = 0; document.body.classList.add('paseando'); santa.g.position.set(-0.6, 0, -27.6); santa.meta = null; }; addEventListener('keydown', finPaseo); $('#c').addEventListener('pointerdown', finPaseo);
  const pasear = dt => { paseo += dt; const n = RUTA.length - 1, u = Math.min(1, paseo / (n * SEG)); ctrl.rig.position.set(0, 0, 0); ctrl.velo.visible = false; cP.getPoint(u, cam.position); cam.lookAt(cM.getPoint(u, vM)); if (paseo > n * SEG + 2) finPaseo(); };
  let esperaVR = 0, ant = 0, t = 0; const M = window.__m = { ms: 0, fps: 0, dc: 0, tri: 0 }; const golpe = d => { if (d < 9) audio.sonar('martillo', (1 - d / 9) ** 2); };
  const mira = new T.Vector3(), ve = (x, z) => { const dx = x - ojosG.x, dz = z - ojosG.z, d = Math.hypot(dx, dz); if (d > 3 && (dx * mira.x + dz * mira.z) < d * Math.hypot(mira.x, mira.z) * 0.25 && Math.abs(mira.y) < 0.75) return false; if (Math.abs(x) < 16.5) return d < (mundo.ahorro ? 18 : 45); const a = ALAS.find(a => a.lado === Math.sign(x) && Math.abs(z - a.z) < 10.7); return !a || a.ve && d < 34; }; let ojosG = new T.Vector3(); const stats = arg.has('stats'); let ac = 0, nf = 0, lento = 0;
  const cuadro = (ahora) => {
    const dt = Math.min(0.05, Math.max(0.001, (ahora - ant) / 1000)) * (window.__x || 1); ant = ahora; t += dt; const i0 = performance.now();
    if (esperaVR && renderer.xr.isPresenting && --esperaVR === 0) { const nuevo = jugar(); if (!nuevo && !ctrl.vuelo) { const h = ctrl.cabeza(); ctrl.colocar(h.x, h.z, ctrl.yaw); } }
    if (paseo >= 0 && !renderer.xr.isPresenting) pasear(dt); else if (vitrina.on && !renderer.xr.isPresenting) { vitrina.act(t); ctrl.velo.visible = false; } else if (juego.paso === 'menu' && !renderer.xr.isPresenting) { const a = Math.sin(t * 0.07) * 0.5; ctrl.rig.position.set(Math.sin(a) * 9, 2.2, 14 - Math.cos(a) * 1); cam.rotation.set(0.1, a * 0.9, 0); ctrl.velo.material.uniforms.f.value = Math.max(0, 1 - t * 1.2); ctrl.velo.visible = t < 1; } else if (!enPausa()) ctrl.act(t, dt);
    const ojos = ojosG = ctrl.cabeza(); if (!enPausa()) juego.act(t, ctrl.modal ? 0 : dt); else if (juego.tPrueba > 0 && vitrina.on) juego.tPrueba = 60; mundo.animar(t, dt, ojos); if (!ctrl.vuelo) { cam.getWorldDirection(mira); elfos.act(t, dt, ojos, golpe, ve); } santa.act(t, dt, ojos); trineo.act(t, dt, ojos); reflejo.act(cam, ctrl.manos, !ctrl.vuelo && ojos.x > 7.4 && ojos.x < 12.2 && Math.abs(ojos.z + 25) < 4);
    mundo.uP.value = renderer.xr.isPresenting ? 1700 : innerHeight * renderer.getPixelRatio() * 0.75; renderer.info.reset(); renderer.render(escena, cam); M.dc = renderer.info.render.calls; M.tri = renderer.info.render.triangles; M.ms += (performance.now() - i0 - M.ms) * 0.05; ac += dt; if (++nf === 30) { M.fps = 30 / ac; ac = nf = 0; if (!renderer.xr.isPresenting && !document.hidden && t > 3 && nitidez > 0.5) { flojo = M.fps < 50 ? flojo + 1 : 0; if (flojo >= 3) { flojo = 0; nitidez = Math.max(0.5, nitidez * 0.82); tam(); } } if (renderer.xr.isPresenting && !mundo.ahorro && t > 6) { lento = M.fps < 62 ? lento + 1 : 0; if (lento > 8) { mundo.ahorro = true; juego.recordar({ escalaVR: 0.8 }); } } if (stats) juego.fps = `${M.fps.toFixed(0)} fps${mundo.ahorro ? ' (ahorro)' : ''}`; if (stats) $('#sta').textContent = `${M.fps.toFixed(0)} fps · ${M.ms.toFixed(1)} ms · ${M.dc} dibujos · nitidez ${Math.round(nitidez * 100)} % · ${(M.tri / 1000).toFixed(0)}k triángulos`; }
  };
  renderer.setAnimationLoop(cuadro); if (arg.has('prueba')) window.__j = { T, vitrina, menuVR, juego, ctrl, santa, elfos, trineo, cam, renderer, escena, mundo, cuadro, LUG, sinc: n => { for (let i = 0; i < n; i++) cuadro(ant + 1000 / 60); } };
  $('#carga').remove(); document.body.classList.add('listo');
}
arrancar().catch(e => { console.error(e); const c = $('#carga'); if (c) c.textContent = 'No se pudo abrir el taller: ' + e.message; });
