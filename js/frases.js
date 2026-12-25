// Todo lo que se oye en el juego. La voz se graba a partir de estos textos (programa/voces.mjs) y el subtítulo es el mismo texto: siempre coinciden.
// Si cambias una frase, vuelve a correr  node programa/voces.mjs  para grabarla.
import { TURNOS, RECADOS, CHARLA, ELFOS } from './datos.js';
export const NINAS = ['Sofía', 'Emma', 'Valentina', 'Isabella', 'Olivia', 'Camila', 'Martina', 'Renata', 'Elena', 'Julieta', 'Abril', 'Antonella', 'Mía', 'Lucía', 'Amelia'];
// ---- Santa, sin datos ----
const S = {
  tutorial: ['¡Jo, jo, jo! ¡Tú eres el elfo nuevo! Ven. Te enseño el taller.'],
  vestir: ['¡Bienvenido al taller! Primero, vístete. Ponte el traje, los guantes y el gorro.'],
  papel: ['Ahora, vamos a envolverlo. Elige el papel que más te guste.'],
  lazo: ['¡Precioso! Ahora, baja la palanca, y le ponemos el lazo.'],
  etiqueta: ['Falta la etiqueta, con el nombre. Pégala en el regalo.'],
  roto: ['¡Uy! Este llegó roto. Toma el martillo, y dale tres golpecitos.'],
  arreglado: ['¡Como nuevo! Ni se nota. Ahora sí, a envolverlo.'],
  apagon: ['¡Ay, se fue la luz! Busca la caja roja, la que parpadea. Y baja la palanca.'],
  luz: ['¡Se hizo la luz! Bien hecho, elfo.'],
  robo: ['¡Eh! ¡El duende se lleva el regalo! ¡Corre, atrápalo!'],
  atrapado: ['¡Lo atrapaste! Recoge el regalo, y llévalo al trineo.'],
  campana: ['¡Saco lleno! Toca la campana, y salgo volando.'],
  galleta: ['¡Jo, jo, jo! ¡Gracias! Esta no cuenta en la dieta.', '¡Una más! Pero no se lo digas a nadie.', '¡Qué rica! Ya perdí la cuenta.'],
  vuelo: ['¡Agárrate fuerte! Toma los regalos de la cesta. Y lánzalos a las chimeneas doradas.'],
  finVuelo: ['¡Qué puntería! Las chimeneas no tuvieron escapatoria.', '¡Buen vuelo! Los que cayeron en la nieve los recogen los conejos.'],
  dianas: ['¡Las cinco! ¡Tenemos campeón de nieve! El trofeo es tuyo. Y el traje blanco, también.'],
  campanas: ['¡Las doce campanas secretas! Eres el mejor elfo de este taller.'],
  robo2: ['¡Trasto, otra vez! ¡Atrápalo, que se hace tarde!'],
  // desde la segunda vez, sin explicar nada
  roto2: ['¡Uy! Otro que llegó roto.'],
  apagon2: ['¡Otra vez la luz!'],
  ultimo: ['¡Muy bien! Solo falta uno.', '¡Vamos, que es el último!'],
  ayuda: ['Claro que sí. Sigue la luz dorada.'],
  // la lista robada
  pista0: ['¡Un momento! ¿Y mi lista de Navidad? Estaba aquí. ¡Mira, huellas moradas! Síguelas, elfo.'],
  pista0b: ['¡Fue el duende! Sin la lista, no sé qué casa es cuál. Tranquilo, elfo. La vamos a encontrar.'],
  pista1: ['¿Oyes eso? Algo está saltando por ahí. ¡Y hay más huellas moradas! Ve a ver.'],
  pista1b: ['¿Apagar la luz, y llevarse el saco? ¡Qué descaro! Mañana, los ojos bien abiertos.'],
  caza: ['¡Se lleva el saco entero! ¡Súbete al trineo, elfo! ¡A ese lo alcanzamos!'],
  cazaVuelo: ['¡Allá va! Lánzale bolas de nieve. Y atrapa los regalos que se le caigan.'],
  cazaMitad: ['¡Muy bien! Cuidado, que ahora él también lanza.'],
  cazaMano: ['¡Se le rompió el cohete! ¡Dale la mano, elfo! ¡Se va a caer!'],
  cazaCarta: ['¡Ay, Trasto! Claro que estás en la lista. Pero nunca me llegó tu carta. Escríbela, que yo la leo.'],
  cazaFin: ['El saco, la lista y un amigo nuevo. ¡Qué noche! Toca la campana, elfo.'],
  // el regalo gigante
  gigante: ['¡Cuidado ahí abajo! Un pueblo entero escribió una sola carta. Quieren un osito para la plaza. ¡Uno gigante!'],
  giganteLazo: ['¡Todo forrado! Ahora, tira de la cuerda para hacer el lazo.'],
  giganteEmpuja: ['¡Precioso! Y ahora, a empujar. Ponte detrás, y camina hacia él.'],
  giganteNieve: ['¡Alto! Hay una montaña de nieve en el camino. ¡Rómpela a golpes!'],
  giganteElfos: ['¡Uf, cómo pesa! Toca el silbato, y pide ayuda a los elfos.'],
  giganteVamos: ['¡Eso es trabajo en equipo! ¡Todos juntos, a empujar!'],
  giganteGlobos: ['¡Llegó! Pero no cabe en el trineo. ¡Que vuele! Infla los globos con la bomba.'],
  giganteFin: ['¡Está flotando! En mil años, nunca vi algo así. ¡Toca la campana!'],
  // el regalo diminuto
  mini: ['Mira esta carta. ¡Es del tamaño de una uña! La firma una familia de ratones. Para visitarlos, hay que ser como ellos. Toma el polvo mágico.'],
  miniPiezas: ['¡Jo, jo! ¡Pareces una miga! El regalo se cayó en tres partes. Búscalas en la mesa. ¡Y cuidado con el ratón de cuerda!'],
  miniAtrapa: ['¡Te pilló! No muerde, pero empuja. Pasa cuando esté de espaldas.'],
  miniDomino: ['¡Ya está completo! Pero la puerta de los ratones no abre. Empuja la primera ficha de dominó.'],
  miniEntrega: ['¡Se abrió! Llévales su regalo. Te esperan en la puerta.'],
  miniFin: ['Un regalo tan pequeño, y mira qué felices. Vuelve a tu tamaño, elfo.'],
};
// ---- Santa, según la carta ----
const PC = {
  otro: C => C.oculto ? [`Uy, ese no es. ${C.pista}`] : [`Ese no es. ${C.nino} pide ${C.pide}.`],
  color: C => [`¡Casi! Es ese juguete, pero de otro color. Pide ${C.pide}.`],
  bien: C => [C.s],
  alTrineo: C => [`¡Listo! Lleva el regalo al saco del trineo.`],
};
// ---- los demás ----
const O = {
  duende: { roba: ['¡Ji, ji, ji! ¡Es mío!'], burla: ['¡No me alcanzas!', '¡Ji, ji, ji!', '¡Muy lento, elfo!', '¡Regalito, regalito!', '¡Por aquí, por aquí!'], cansa: ['Uf… me cansé.'], pierde: ['¡Ay! Me atrapaste. ¡Otra vez, otra vez!'],
    nota0: ['¡Ji, ji! La lista la tengo yo. ¡A que no me encuentras!'], nota1: ['¡Sorpresa! ¡Ji, ji, ji! ¡Caíste en mi caja!'], huye: ['¡El saco es mío! ¡Adiós, lentos!'], golpe: ['¡Ay! ¡Mi regalo!', '¡Oye! ¡Eso está frío!', '¡Ay, ay! ¡No vale!'], cae: ['¡Ay, ay, ay! ¡Se rompió! ¡Ayuda!'], salvado: ['¿Me salvaste? ¿A mí? Pero si yo les robé todo.'], porque: ['Solo quería ver si mi nombre estaba en la lista. Me llamo Trasto. Nunca me han traído un regalo.'], amigo: ['¡Mira, elfo! ¡Sin manos!', '¡Hola, amigo! ¿Viste mi patineta?', '¡Soy el más rápido del Polo Norte!'] },
  elfo: { ...Object.fromEntries(ELFOS.map((t, i) => ['e' + i, [t]])), ...Object.fromEntries([['vehiculos', 'roja'], ['aviones', 'azul'], ['peluches', 'rosa'], ['munecas', 'morada'], ['musica', 'amarilla'], ['juegos', 'verde']].map(([a, c]) => ['ala-' + a, [`Creo que está en el ala ${c}.`]])), empuja: ['¡A la una, a las dos y a las tres!'], llega: ['¡Ya vamos! ¡Todos a empujar!'], hurra: ['¡Hurra! ¡Lo logramos!'], tiro: ['¡Buen tiro!', '¡En el blanco!', '¡Qué puntería!'],
    'f-hola': ['¡Bienvenido a la feria de los elfos! Hay cinco juegos. Toca una estrella y a jugar.'], 'f-renos': ['¡Los renos tienen hambre! Mira qué pide cada uno y lánzale su comida. ¡Rápido!'], 'f-nieve': ['¡Guerra de nieve! Los duendes se esconden en el fuerte. ¡Dales a todos! El dorado, vale triple.'], 'f-topos': ['¡Los duendes se metieron en las cajas! Dales con el martillo. Pero a los pingüinos no, ¿eh?'], 'f-eco': ['Las campanas cantan una melodía. Escúchala bien y repítela. Cada vez es más larga.'], 'f-lluvia': ['¡El cañón de regalos se volvió loco! Atrápalos todos, y cuidado con el carbón.'],
    'f-tres': ['¡Tres estrellas! ¡Eres una leyenda!', '¡Increíble! ¡Tres estrellas!'], 'f-bien': ['¡Muy bien jugado!', '¡Bien hecho! ¿Vamos por más estrellas?'], 'f-otra': ['¡Casi! Inténtalo otra vez.', 'Estuviste cerca. ¿Otra ronda?'], 'f-premio': ['¡Ganaste en los cinco juegos! Este traje es para ti. ¡Eres el rey de la feria!'] },
  raton: { gracias: ['¡Es del tamaño justo! ¡Gracias, elfo!'], hola: ['¡Llegó! ¡Llegó! ¡Santa sí leyó nuestra carta!'] },
};
const ult = {}; const elige = (k, L) => { if (L.length === 1) return L[0]; let i; do i = Math.random() * L.length | 0; while (i === ult[k]); ult[k] = i; return L[i]; };
export const frase = (k, C) => elige(k, k in S ? S[k] : PC[k](C));
export const de = (quien, k) => elige(quien + k, O[quien][k]);
export const vozNino = C => C.nino === 'Trasto' ? 'duende' : NINAS.includes(C.nino) ? 'nina' : 'nino';
// Clave corta y estable de cada grabación.
export function clave(quien, txt) { let a = 0x811c9dc5, b = 5381; for (const x of quien + '|' + txt) { const k = x.codePointAt(0); a = Math.imul(a ^ k, 0x01000193) >>> 0; b = (Math.imul(b, 33) + k) >>> 0; } return a.toString(36) + b.toString(36); }
export function todas() {
  const L = [], p = (q, t) => L.push([q, t]); for (const k in S) S[k].forEach(t => p('santa', t)); for (const T of TURNOS) { p('santa', T.intro); p('santa', T.fin); T.cartas.forEach(C => { p(vozNino(C), C.texto); for (const k in PC) PC[k](C).forEach(t => p('santa', t)); }); }
  for (const k in RECADOS) { p('santa', RECADOS[k].pide); p('santa', RECADOS[k].gracias); } for (const [, R] of CHARLA) R.forEach(t => p('santa', t)); for (const q in O) for (const k in O[q]) O[q][k].forEach(t => p(q, t)); const v = new Set(); return L.filter(([q, t]) => !v.has(q + t) && v.add(q + t));
}
