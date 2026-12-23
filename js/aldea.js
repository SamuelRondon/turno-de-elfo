// El pueblo que se sobrevuela con Santa.
import * as T from 'three';
import { Kit, azar } from './kit.js';
export const LARGO = 400, ALTO = 9.5;
export function crearAldea(escena) {
  const R = azar(77), g = new T.Group(), k = new Kit(), focos = [], chimeneas = [], rr = (a, b) => a + R() * (b - a);
  k.quad('#c4d8f7', [-150, 0, LARGO + 150], [150, 0, LARGO + 150], [150, 0, -80], [-150, 0, -80], 9);
  const casa = (x, z, s, ch) => {
    const c = ['#b8473d', '#3f7f9c', '#d9a441', '#5d8f56', '#8d5c9e'][R() * 5 | 0], w = 6.2, h = 3.6, d = 6;
    k.box(c, [w, h, d], [x, h / 2, z]); for (const q of [-1, 1]) k.box('#eef5ff', [4.4, 0.4, d + 1], [x + q * 1.75, h + 1.15, z], [0, 0, -q * 0.62]); k.cyl(c, [0.01, 3.1, 2.3], [x, h + 1.1, z], [0, Math.PI / 4, 0], 0, 4);
    for (const q of [-1.6, 1.6]) { k.box('#ffc860', [1, 1.1, 0.08], [x - s * (w / 2 + 0.02), 1.9, z + q], [0, Math.PI / 2, 0], 0.7).box('#ffc860', [1, 1.1, 0.08], [x + q, 1.9, z - d / 2 - 0.02], undefined, 0.7); for (const a of [-0.55, 0.55]) k.box('#fff', [0.1, 1.3, 0.14], [x + q + a, 1.9, z - d / 2 - 0.04]); }
    k.box('#5a2e18', [0.12, 2, 1.1], [x - s * (w / 2 + 0.02), 1, z]); for (let i = 0; i < 7; i++) k.sph(['#ff4a4a', '#ffd34d', '#4dff88', '#5ab0ff'][i % 4], 0.12, [x - 3 + i, h - 0.1, z - d / 2 - 0.35], undefined, 0.9, 6);
    focos.push({ p: [x - s * 5, 2.5, z - 2], r: 5, i: 1.1, c: [1, 0.65, 0.3] });
    if (ch) { const cx = x - s * 1.5; k.box('#8a3a2e', [1.3, 3.2, 1.3], [cx, h + 2, z]).box('#eef5ff', [1.6, 0.3, 1.6], [cx, h + 3.6, z]).box('#1a0f0c', [0.95, 0.06, 0.95], [cx, h + 3.77, z]); const m = new T.Mesh(new T.TorusGeometry(1.15, 0.09, 8, 28).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd84d' })); m.position.set(cx, h + 4.3, z); g.add(m); chimeneas.push({ p: new T.Vector3(cx, h + 3.9, z), m, ok: false }); }
  };
  for (let i = 0; i < 15; i++) { const s = i % 2 ? 1 : -1, z = 34 + i * 23; casa(s * rr(8, 10), z, s, true); casa(-s * rr(13, 17), z + rr(-3, 3), -s, false); casa(s * rr(22, 27), z + rr(6, 12), s, false); }
  for (let i = 0; i < 130; i++) { const s = R() < 0.5 ? -1 : 1, x = s * rr(30, 75), z = rr(-40, LARGO + 100), h = rr(4, 10); k.cyl('#1d6b3c', [0.01, h * 0.3, h * 0.6], [x, h * 0.4, z], undefined, 0, 7).cyl('#e4efff', [0.01, h * 0.2, h * 0.4], [x, h * 0.68, z], undefined, 0, 7); }
  k.iluminar(focos, { abajo: [0.12, 0.16, 0.32], arriba: [0.38, 0.5, 0.84] }); g.add(new T.Mesh(k.geo(), new T.MeshBasicMaterial({ vertexColors: true }))); g.visible = false; escena.add(g);
  return { g, chimeneas };
}
