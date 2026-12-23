// Constructor de modelos: junta muchas piezas simples en una sola malla con colores por vértice.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const memo = new Map();
const geo = (k, f) => { let g = memo.get(k); if (!g) { g = f(); memo.set(k, g); } return g; };
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3();
const _n = new T.Matrix3(), _v = new T.Vector3(), _c = new T.Color();

// Colores que brillan: metal, papel de regalo, charol. 0 = mate, 1 = espejo.
const BRILLO = new Map(Object.entries({ '#f0b83a': 0.95, '#f2b430': 0.95, '#ffd34d': 0.55, '#c98246': 0.95, '#c9ccd4': 0.7, '#8c8f9a': 0.7, '#b9bcc6': 0.7, '#c4212c': 0.22, '#d3202c': 0.4, '#1f8a45': 0.4, '#2559c9': 0.4, '#8a43cf': 0.4, '#ff8fbf': 0.4, '#a81722': 0.55, '#24242a': 0.4, '#26262c': 0.3, '#e0252f': 0.4, '#2f74e8': 0.4, '#2fae52': 0.4, '#ffc72e': 0.4, '#9455e0': 0.4, '#ff8a2b': 0.4, '#a9dcf5': 0.6, '#e01f30': 0.85, '#1c9a4a': 0.85, '#2a6be0': 0.85, '#dfe6f2': 0.9, '#a93fd0': 0.85 }));

export function matriz(p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  _q.setFromEuler(_e.set(r[0], r[1], r[2]));
  if (typeof s === 'number') _s.setScalar(s); else _s.set(...s);
  return _m.compose(_p.set(...p), _q, _s);
}

export class Kit {
  static red = 1; // recorte general de caras (1 = todas)
  static fino = 1; // más caras para lo que se toma en la mano
  static bajo = false; // versión ligera para lo lejano y lo decorativo
  constructor() { this.pos = []; this.nor = []; this.col = []; this.luz = []; this.bri = []; this.idx = []; }
  get verts() { return this.pos.length / 3; }
  raw(g, color, m, luz = 0) {
    const base = this.verts, P = g.attributes.position, N = g.attributes.normal;
    _n.getNormalMatrix(m); _c.set(color); const br = luz ? 0 : BRILLO.get(color) || 0;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(m); this.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize(); this.nor.push(_v.x, _v.y, _v.z);
      const k = 1 + luz; this.col.push(_c.r * k, _c.g * k, _c.b * k); this.luz.push(luz ? 1 : 0); this.bri.push(br);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(base + g.index.getX(i));
    else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
    return this;
  }
  box(c, d, p, r, l) { return this.raw(geo('b', () => new T.BoxGeometry(1, 1, 1)), c, matriz(p, r, d), l); }
  rbox(c, d, rad, p, r, l) { if (Kit.bajo) return this.box(c, d, p, r, l); const n = Kit.red < 1 ? 1 : 2; return this.raw(geo('r' + d + rad + n, () => new RoundedBoxGeometry(...d, n, rad)), c, matriz(p, r), l); }
  sph(c, d, p, r, l, seg = 12) {
    if (Kit.bajo) seg = Math.max(5, seg >> 1); else if (Kit.red < 1) seg = Math.max(6, Math.round(seg * Kit.red)); else if (Kit.fino > 1 && d && (d[0] ?? d) > 0.03) seg = Math.round(seg * Kit.fino);
    return this.raw(geo('s' + seg, () => new T.SphereGeometry(1, seg, Math.max(seg < 8 ? 4 : 6, seg * 0.7 | 0))), c, matriz(p, r, d), l);
  }
  cyl(c, [r1, r2, h], p, r, l, seg = 12) { if (Kit.bajo) seg = Math.min(seg, Math.max(5, seg * 0.55 | 0)); else if (Kit.red < 1 && seg > 7) seg = Math.max(7, Math.round(seg * Kit.red)); else if (Kit.fino > 1 && seg > 11) seg = Math.round(seg * Kit.fino); return this.raw(geo(`c${r1},${r2},${h},${seg}`, () => new T.CylinderGeometry(r1, r2, h, seg)), c, matriz(p, r), l); }
  tor(c, [R, r, arco = Math.PI * 2], p, rot, l, seg = 16) { const rad = Kit.bajo ? 4 : Kit.red < 1 ? 5 : 6; if (Kit.bajo) seg = Math.max(6, seg >> 1); else if (seg > 9) seg = Math.max(8, Math.round(seg * Kit.red)); return this.raw(geo(`t${R},${r},${arco},${seg},${rad}`, () => new T.TorusGeometry(R, r, rad, seg, arco)), c, matriz(p, rot), l); }
  cap(c, [r, h], p, rot, l) { return this.raw(geo(`k${r},${h},${Kit.bajo},${Kit.red}`, () => Kit.bajo ? new T.CapsuleGeometry(r, h, 2, 6) : new T.CapsuleGeometry(r, h, Kit.red < 1 ? 3 : 4, Kit.red < 1 ? 7 : 10)), c, matriz(p, rot), l); }
  lat(c, pts, p, r, s = 1, seg = 18) { if (Kit.bajo) seg = seg >> 1; return this.raw(new T.LatheGeometry(pts.map(a => new T.Vector2(...a)), seg), c, matriz(p, r, s)); }
  tubo(c, r, a, b, l, seg = 8) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const m = new T.Matrix4().compose(A.add(B).multiplyScalar(0.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()), new T.Vector3(r, L, r));
    return this.raw(geo('u' + seg, () => new T.CylinderGeometry(1, 1, 1, seg)), c, m, l);
  }
  // Paño dividido en cuadros para que la luz precalculada se vea suave.
  quad(c, a, b, cc, d, paso = 1.5, l = 0) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), C = new T.Vector3(...cc), D = new T.Vector3(...d);
    const nu = Math.max(1, Math.ceil(A.distanceTo(B) / paso)), nv = Math.max(1, Math.ceil(A.distanceTo(D) / paso));
    const n = B.clone().sub(A).cross(D.clone().sub(A)).normalize(), base = this.verts; _c.set(c);
    const u = new T.Vector3(), v = new T.Vector3();
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      u.lerpVectors(A, B, i / nu); v.lerpVectors(D, C, i / nu); u.lerp(v, j / nv);
      this.pos.push(u.x, u.y, u.z); this.nor.push(n.x, n.y, n.z);
      const k = 1 + l; this.col.push(_c.r * k, _c.g * k, _c.b * k); this.luz.push(l ? 1 : 0); this.bri.push(0);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const o = base + j * (nu + 1) + i; this.idx.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1);
    }
    return this;
  }
  // Hoja de pino o mechón: pirámide fina de 3 caras con la punta más clara.
  aguja(c, b, d, largo, w, nor = d, claro = 1.5) {
    const [x, y, z] = d, o = this.verts; let ax = -z, az = x, L = Math.hypot(ax, az); if (L < 1e-3) { ax = 1; az = 0; L = 1; } ax /= L; az /= L; const bx = y * az, by = z * ax - x * az, bz = -y * ax; _c.set(c);
    for (let i = 0; i < 3; i++) { const a = i * 2.094, C = Math.cos(a) * w, S = Math.sin(a) * w; this.pos.push(b[0] + ax * C + bx * S, b[1] + by * S, b[2] + az * C + bz * S); this.nor.push(...nor); this.col.push(_c.r, _c.g, _c.b); this.luz.push(0); this.bri.push(0); }
    this.pos.push(b[0] + x * largo, b[1] + y * largo, b[2] + z * largo); this.nor.push(...nor); this.col.push(_c.r * claro, _c.g * claro, _c.b * claro); this.luz.push(0); this.bri.push(0);
    this.idx.push(o, o + 1, o + 3, o + 1, o + 2, o + 3, o + 2, o, o + 3); return this;
  }
  put(k, p, r, s) {
    const m = matriz(p, r, s).clone(); _n.getNormalMatrix(m); const base = this.verts;
    for (let i = 0; i < k.pos.length; i += 3) {
      _v.set(k.pos[i], k.pos[i + 1], k.pos[i + 2]).applyMatrix4(m); this.pos.push(_v.x, _v.y, _v.z);
      _v.set(k.nor[i], k.nor[i + 1], k.nor[i + 2]).applyMatrix3(_n).normalize(); this.nor.push(_v.x, _v.y, _v.z);
      this.col.push(k.col[i], k.col[i + 1], k.col[i + 2]);
    }
    for (const x of k.luz) this.luz.push(x); for (const x of k.bri) this.bri.push(x);
    for (const i of k.idx) this.idx.push(base + i);
    return this;
  }
  // Luz precalculada: ambiente + focos + oscurecido del suelo junto a los muebles.
  iluminar(focos, amb, muebles = [], rincon = 0) {
    const { pos: P, nor: N, col: C } = this;
    for (let i = 0; i < this.verts; i++) {
      if (this.luz[i]) continue;
      const o = i * 3, x = P[o], y = P[o + 1], z = P[o + 2], nx = N[o], ny = N[o + 1], nz = N[o + 2];
      const k = 0.5 + ny * 0.5;
      let r = amb.abajo[0] + (amb.arriba[0] - amb.abajo[0]) * k, g = amb.abajo[1] + (amb.arriba[1] - amb.abajo[1]) * k, b = amb.abajo[2] + (amb.arriba[2] - amb.abajo[2]) * k;
      for (const f of focos) {
        const dx = f.p[0] - x, dy = f.p[1] - y, dz = f.p[2] - z, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > f.r * f.r * 9) continue;
        const d = Math.sqrt(d2) + 0.01, inc = Math.max(0, (nx * dx + ny * dy + nz * dz) / d * 0.75 + 0.25);
        const q = f.i * inc / (1 + d2 / (f.r * f.r) * 4) * (1 - d2 / (f.r * f.r * 9));
        r += f.c[0] * q; g += f.c[1] * q; b += f.c[2] * q;
      }
      if (y < 0.12 && ny > 0.9) {
        let s = 1;
        for (const m of muebles) {
          if (m.y0 > 0.7) continue;
          const dx = Math.max(m.x0 - x, 0, x - m.x1), dz = Math.max(m.z0 - z, 0, z - m.z1), d = dx + dz;
          if (d < 1.4) s = Math.min(s, 0.45 + 0.55 * d / 1.4);
        }
        r *= s; g *= s; b *= s;
      }
      if (rincon) { const q = 1 - rincon * Math.exp(-y * 1.1); r *= q; g *= q; b *= q; }
      C[o] *= r; C[o + 1] *= g; C[o + 2] *= b;
    }
    return this;
  }
  geo(uv = 0) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute('brillo', new T.Float32BufferAttribute(this.bri, 1));
    if (uv) {
      const U = [];
      for (let i = 0; i < this.pos.length; i += 3) {
        const [x, y, z] = [this.pos[i], this.pos[i + 1], this.pos[i + 2]], a = Math.abs(this.nor[i]), b = Math.abs(this.nor[i + 1]), c = Math.abs(this.nor[i + 2]);
        if (b >= a && b >= c) U.push(x * uv, z * uv); else if (a >= c) U.push(z * uv, y * uv); else U.push(x * uv, y * uv);
      }
      g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    }
    g.setIndex(this.idx); g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

// Reflejos: un cubo con la foto del taller, corregido a las paredes de la sala. Un solo cubo para todo.
export const REF = { cubo: { value: null }, fuerza: { value: 1 } };
const CAJA = `uniform samplerCube cubo;uniform float fuerza;
vec3 reflejo(vec3 p,vec3 r,float n){vec3 lo=vec3(-16.,0.,-32.),hi=vec3(16.,17.,32.),c=vec3(0.,3.,13.);if(abs(p.x)>16.2&&p.z<32.){float s=sign(p.x),q=clamp(floor(p.z/21.+.5),-1.,1.)*21.;lo=vec3(s>0.?16.:-44.,0.,q-10.5);hi=vec3(s>0.?44.:-16.,7.5,q+10.5);c=vec3(s*30.,3.,q);}
r+=vec3(1e-4);vec3 m=max((hi-p)/r,(lo-p)/r);float d=max(min(min(m.x,m.y),m.z),0.);return textureLod(cubo,p+r*d-c,n).rgb;}`;
export function conBrillo(mat, borde = 0) {
  mat.onBeforeCompile = s => {
    s.uniforms.cubo = REF.cubo; s.uniforms.fuerza = REF.fuerza;
    s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float brillo;varying float vB;varying vec3 vR,vP;varying float vF;void main() {').replace('#include <project_vertex>', `#include <project_vertex>
      vec3 nw=normal;vec4 pw=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      nw=mat3(instanceMatrix)*nw;pw=instanceMatrix*pw;
      #endif
      nw=normalize(mat3(modelMatrix)*nw);pw=modelMatrix*pw;vP=pw.xyz;vec3 vis=normalize(pw.xyz-cameraPosition);vR=reflect(vis,nw);vB=brillo;vF=1.-max(0.,-dot(vis,nw));`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying float vB;varying vec3 vR,vP;varying float vF;${CAJA}\nvoid main() {`).replace('#include <opaque_fragment>', `float fr=vF*vF*vF;
      if(vB>.01){vec3 e=reflejo(vP,normalize(vR),mix(4.,1.6,vB))*fuerza;outgoingLight=outgoingLight*(1.-vB*.35)+e*mix(vec3(1.),diffuseColor.rgb*1.6,vB)*vB*(.32+fr*.9);}
      ${borde ? `outgoingLight+=vec3(1.,.62,.32)*fr*${borde.toFixed(2)};` : ''}
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'brillo' + borde; return mat;
}
// Suelo: madera barnizada con el mapa de luces y sombras precalculado y el reflejo borroso de la sala.
export function matSuelo(map, luz, lim, refl) {
  const mat = new T.MeshBasicMaterial({ map, vertexColors: true });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { cubo: REF.cubo, fuerza: REF.fuerza, tLuz: { value: luz }, lim: { value: new T.Vector2(...lim) } });
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vP;void main() {').replace('#include <project_vertex>', '#include <project_vertex>\nvP=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vP;uniform sampler2D tLuz;uniform vec2 lim;${CAJA}\nvoid main() {`).replace('#include <opaque_fragment>', `vec3 L=texture2D(tLuz,vP.xz/(lim*2.)+.5).rgb;outgoingLight*=L;
      ${refl ? `vec3 vis=normalize(vP-cameraPosition);float f=1.-abs(vis.y);f=.1+.75*f*f*f;vec3 r=vec3(vis.x,-vis.y,vis.z);float gr=sampledDiffuseColor.g;r.xz+=(gr-.8)*.12;vec3 e=reflejo(vP,normalize(r),2.6)*fuerza;outgoingLight+=e*f*${refl.toFixed(2)}*(.35+.65*gr)*min(1.,.35+L.g);` : ''}
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'suelo' + refl; return mat;
}
export const matDin = conBrillo(new T.MeshLambertMaterial({ vertexColors: true }), 0.16);
export const matLuz = new T.MeshBasicMaterial({ vertexColors: true });

export function lienzo(w, h, pintar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); pintar(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  t.pintar = f => { x.clearRect(0, 0, w, h); f(x, w, h); t.needsUpdate = true; };
  return t;
}
export function renglones(x, txt, ancho) {
  const out = [];
  for (const par of String(txt).split('\n')) {
    let l = '';
    for (const p of par.split(' ')) { const n = l ? l + ' ' + p : p; if (x.measureText(n).width > ancho && l) { out.push(l); l = p; } else l = n; }
    out.push(l);
  }
  return out;
}
export const azar = s => () => { s = Math.imul(s ^ s >>> 15, s | 1); s ^= s + Math.imul(s ^ s >>> 7, s | 61); return ((s ^ s >>> 14) >>> 0) / 4294967296; };
