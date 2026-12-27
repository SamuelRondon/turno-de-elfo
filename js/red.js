// Salas entre amigos: los visores se conectan directo entre sí (WebRTC) y quien crea la sala reparte los mensajes.
// El servicio público de PeerJS solo sirve para encontrarse con el código; por ahí no pasa la partida.
const SRV = 'wss://0.peerjs.com/peerjs?key=peerjs&version=1.5.4', ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }] };
const sala = c => 'turno-de-elfo-' + c, azarN = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }, clave = () => azarN(4e9).toString(36) + azarN(4e9).toString(36);
export const MAX = 4;
export class Red {
  // al: { entra(id), sale(id), llega(de, msg), cae(motivo) }
  constructor(al) { this.al = al; this.pares = new Map(); this.yo = -1; this.codigo = ''; this.anfitrion = false; this.muerta = false; }
  crear() { this.anfitrion = true; this.yo = 0; return new Promise((si, no) => { let n = 0; const prueba = () => { this.codigo = String(100000 + azarN(900000)); this.abrir(sala(this.codigo), { OPEN: () => si(this.codigo), 'ID-TAKEN': () => ++n < 5 ? prueba() : no(Error('No se pudo crear la sala.')), falla: () => no(Error('No hay conexión con el servicio de salas. Revisa tu internet.')) }); }; prueba(); }); }
  unir(codigo) {
    this.codigo = codigo; return new Promise((si, no) => {
      const fin = (f, v) => { clearTimeout(this._to); f(v); }, mal = t => { if (this.yo < 0) { fin(no, Error(t)); this.cerrar(); } }; this._to = setTimeout(() => mal('No se pudo conectar con tu amigo. Prueben los dos en la misma red wifi.'), 22000); this._mal = mal;
      this.abrir('elfo-' + clave(), { OPEN: async () => { const p = this.par(sala(codigo)); p.listo = () => { }; this.alHola = id => { this.yo = id; fin(si, id); this.soltarWs(); }; const o = await p.pc.createOffer(); await p.pc.setLocalDescription(o); this.manda('OFFER', p.dst, { sdp: o }); }, falla: () => mal('No hay conexión con el servicio de salas. Revisa tu internet.') });
    });
  }
  abrir(id, on) {
    this.soltarWs(); const ws = this.ws = new WebSocket(`${SRV}&id=${id}&token=${this.token ||= clave()}`); let abierto = false;
    ws.onmessage = e => { let d; try { d = JSON.parse(e.data); } catch { return; } if (this.ws !== ws) return; if (d.type === 'OPEN') { abierto = true; this._l = setInterval(() => ws.readyState === 1 && ws.send('{"type":"HEARTBEAT"}'), 5000); } if (on[d.type]) on[d.type](); else this.senal(d); };
    ws.onerror = () => { if (this.ws === ws && !abierto) on.falla?.(); }; ws.onclose = () => { if (this.ws !== ws || this.muerta) return; clearInterval(this._l); if (!abierto) on.falla?.(); else if (this.anfitrion) this._re = setTimeout(() => this.abrir(id, { 'ID-TAKEN': () => { this._re = setTimeout(() => this.abrir(id, {}), 8000); } }), 3000); };
  }
  soltarWs() { clearInterval(this._l); clearTimeout(this._re); const w = this.ws; this.ws = null; try { w?.close(); } catch { } }
  // el servicio exige los mismos campos que usa la biblioteca PeerJS
  manda(type, dst, p) { const c = this.con ||= 'dc_' + clave(), payload = { ...p, type: 'data', connectionId: c, ...(type === 'OFFER' ? { label: c, reliable: true, serialization: 'json', metadata: {}, browser: 'chrome' } : {}) }; if (this.ws?.readyState === 1) this.ws.send(JSON.stringify({ type, dst, payload })); }
  async senal(d) {
    try {
      const P = d.payload || {}; let p = [...this.pares.values()].find(q => q.dst === d.src);
      if (d.type === 'EXPIRE' && !this.anfitrion) return this._mal?.('No encontramos esa sala. Revisa el código con tu amigo.');
      if (d.type === 'OFFER' && this.anfitrion && P.sdp) { if (p) return; let id = 1; while (this.pares.has(id)) id++; if (id >= MAX) return this.manda('ANSWER', d.src, { lleno: 1 }); p = this.par(d.src, id); await p.pc.setRemoteDescription(P.sdp); const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); this.manda('ANSWER', d.src, { sdp: a }); }
      else if (d.type === 'ANSWER' && p && !this.anfitrion) { if (P.lleno) return this._mal?.(`La sala está llena: caben ${MAX}.`); await p.pc.setRemoteDescription(P.sdp); }
      else if (d.type === 'CANDIDATE' && p && P.candidate) { if (!p.pc.remoteDescription) { p.cola.push(P.candidate); return; } await p.pc.addIceCandidate(P.candidate); } else return;
      if (p?.pc.remoteDescription) for (const c of p.cola.splice(0)) await p.pc.addIceCandidate(c);
    } catch (e) { console.warn('sala:', e.message); }
  }
  par(dst, id = 0) {
    const pc = new RTCPeerConnection(ICE), p = { dst, id, pc, cola: [], visto: performance.now(), dentro: false }; this.pares.set(id, p); pc.onicecandidate = e => { if (e.candidate) this.manda('CANDIDATE', dst, { candidate: e.candidate.toJSON() }); };
    p.fijo = pc.createDataChannel('fijo', { negotiated: true, id: 1 }); p.veloz = pc.createDataChannel('veloz', { negotiated: true, id: 2, ordered: false, maxRetransmits: 0 });
    for (const c of [p.fijo, p.veloz]) c.onmessage = e => { p.visto = performance.now(); if (typeof e.data !== 'string' || e.data.length > 4000) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m && typeof m === 'object') this.recibe(p, m); };
    p.fijo.onopen = () => { if (this.anfitrion) { p.dentro = true; p.fijo.send(JSON.stringify({ hola: id })); this.al.entra(id); } }; p.fijo.onclose = () => this.pierde(p); pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) this.pierde(p); };
    this._v ??= setInterval(() => { for (const q of [...this.pares.values()]) { if (q.fijo.readyState === 'open') q.fijo.send('{"vivo":1}'); if (performance.now() - q.visto > 40000) this.pierde(q); } }, 4000); return p;
  }
  recibe(p, m) {
    if (m.vivo) return; if (this.anfitrion) { if (!m.m || typeof m.m !== 'object') return; if (!m.solo) this.reparte(p.id, m.m, m.r, p.id); this.al.llega(p.id, m.m); return; }
    if (m.hola > 0 && m.hola < MAX && this.yo < 0) return this.alHola(m.hola); if (m.fuera !== undefined) return this.al.sale(m.fuera); if (Number.isInteger(m.d) && m.m && typeof m.m === 'object') this.al.llega(m.d, m.m);
  }
  pon(p, s, r) { const c = r ? p.veloz : p.fijo; if (c.readyState === 'open' && (!r || c.bufferedAmount < 20000)) try { c.send(s); } catch { } }
  reparte(d, m, r, menos) { const s = JSON.stringify({ d, m }); for (const p of this.pares.values()) if (p.id !== menos && p.dentro) this.pon(p, s, r); }
  // r: rápido (puede perderse). solo: únicamente para quien creó la sala.
  enviar(m, r = false, solo = false) { if (this.anfitrion) { if (!solo) this.reparte(0, m, r); } else { const p = this.pares.get(0); if (p) this.pon(p, JSON.stringify({ m, r, solo }), r); } }
  enviarA(id, m) { const p = this.pares.get(id); if (p) this.pon(p, JSON.stringify({ d: 0, m })); }
  pierde(p) {
    if (this.muerta || this.pares.get(p.id) !== p) return; this.pares.delete(p.id); try { p.pc.close(); } catch { }
    if (!this.anfitrion) { if (this.yo < 0) return this._mal?.('No se pudo conectar con tu amigo. Prueben los dos en la misma red wifi.'); this.cerrar(); this.al.cae(); return; } if (p.dentro) { const s = JSON.stringify({ fuera: p.id }); for (const q of this.pares.values()) this.pon(q, s); this.al.sale(p.id); }
  }
  cerrar() { if (this.muerta) return; this.muerta = true; clearInterval(this._v); clearTimeout(this._to); this.soltarWs(); for (const p of this.pares.values()) try { p.pc.close(); } catch { } this.pares.clear(); }
}
