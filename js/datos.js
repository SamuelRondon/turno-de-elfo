// Todo el contenido editable: alas, juguetes, cartas y turnos.
export const COL = { rojo: '#e0252f', azul: '#2f74e8', verde: '#2fae52', amarillo: '#ffc72e', rosa: '#ff7fb5', morado: '#9455e0', blanco: '#f7f3ea', marron: '#a8683a', dorado: '#f2b430', naranja: '#ff8a2b', jengibre: '#b5713a', hielo: '#8fd0f5', renito: '#8f5a33' };

// lado -1 = izquierda mirando al norte, +1 = derecha; z = centro del ala
export const ALAS = [
  { id: 'vehiculos', nombre: 'VEHÍCULOS', color: '#d8323a', lado: -1, z: -21, juguetes: ['camion', 'carro', 'tren'], gigante: ['camion', 'rojo', 7] },
  { id: 'aviones', nombre: 'AVIONES', color: '#2f74e8', lado: -1, z: 0, juguetes: ['avion', 'cohete', 'helicoptero'], gigante: ['cohete', 'rojo', 8] },
  { id: 'peluches', nombre: 'PELUCHES', color: '#ff7fb5', lado: -1, z: 21, juguetes: ['osito', 'conejo', 'pinguino'], gigante: ['osito', 'marron', 9] },
  { id: 'munecas', nombre: 'MUÑECAS', color: '#9455e0', lado: 1, z: -21, juguetes: ['muneca', 'castillo', 'unicornio'], gigante: ['castillo', 'rosa', 9] },
  { id: 'musica', nombre: 'MÚSICA', color: '#f2a516', lado: 1, z: 0, juguetes: ['tambor', 'guitarra', 'trompeta'], gigante: ['tambor', 'rojo', 8] },
  { id: 'juegos', nombre: 'JUEGOS', color: '#2fae52', lado: 1, z: 21, juguetes: ['robot', 'rompecabezas', 'patineta'], gigante: ['robot', 'azul', 9] },
];
export const COLORES = {
  camion: ['rojo', 'azul', 'verde'], carro: ['rojo', 'amarillo', 'azul'], tren: ['rojo', 'verde', 'azul'],
  avion: ['rojo', 'azul', 'amarillo'], cohete: ['rojo', 'azul', 'morado'], helicoptero: ['rojo', 'verde', 'naranja'],
  osito: ['marron', 'blanco', 'rosa'], conejo: ['blanco', 'rosa', 'azul'], pinguino: ['rojo', 'azul', 'verde'],
  muneca: ['rosa', 'azul', 'amarillo'], castillo: ['rosa', 'azul', 'morado'], unicornio: ['rosa', 'azul', 'morado'],
  tambor: ['rojo', 'azul', 'verde'], guitarra: ['rojo', 'azul', 'naranja'], trompeta: ['dorado', 'rojo', 'azul'],
  robot: ['rojo', 'azul', 'verde'], pelota: ['rojo', 'azul', 'verde'], rompecabezas: ['rojo', 'azul', 'verde'], patineta: ['rojo', 'azul', 'morado'],
};
const NOM = { camion: 'Camión', carro: 'Carro', tren: 'Tren', avion: 'Avión', cohete: 'Cohete', helicoptero: 'Helicóptero', osito: 'Osito', conejo: 'Conejo', pinguino: 'Pingüino', muneca: 'Muñeca', castillo: 'Castillo', unicornio: 'Unicornio', tambor: 'Tambor', guitarra: 'Guitarra', trompeta: 'Trompeta', robot: 'Robot', pelota: 'Pelota', rompecabezas: 'Rompecabezas', patineta: 'Patineta' };
const FEM = ['muneca', 'guitarra', 'trompeta', 'pelota', 'patineta'], CN = { marron: 'marrón', dorado: 'dorado' };
export const nomJuguete = (j, k) => { const f = FEM.includes(j), q = CN[k] || k; return `${NOM[j]} ${f ? q.replace(/o$/, 'a') : q}`; };
// oculto: la carta es una adivinanza y no lleva dibujo. gracias: la nota que se lee al terminar el turno.
const c = (nino, edad, j, color, pide, texto, pista, gracias, oculto) => ({ nino, edad, j, color, pide, texto, pista, gracias, oculto });
// sorpresas: { número de carta: 'roto' | 'duende' | 'apagon' }
export const TURNOS = [
  { nombre: 'Tu primer día', nuevo: 'Lee, busca, envuelve y entrega', par: 240, recado: 'galleta', cartas: [
    c('Sofía', 6, 'muneca', 'rosa', 'una muñeca rosa', 'Me porté bien casi todo el año. Quiero una muñeca con vestido ROSA. Ya le tengo una camita lista.', 'Está en MUÑECAS, el ala morada.', '¡Duerme en su camita, al lado de la mía!')] },
  { nombre: 'Llega el correo', nuevo: '2 juguetes', par: 360, recado: 'lena', cartas: [
    c('Mateo', 7, 'avion', 'azul', 'un avión azul', 'Mi papá trabaja lejos. Con un avión AZUL puedo ir a visitarlo cuando quiera.', 'Está en AVIONES, el ala azul.', '¡Papá llegó hoy! Volamos el avión juntos.'),
    c('Emma', 8, 'rompecabezas', 'verde', 'un rompecabezas verde', 'Mi abuela y yo armamos rompecabezas los domingos. Nos falta uno de caja VERDE.', 'Está en JUEGOS, el ala verde.', 'La abuela dice que le hiciste trampa: ¡es dificilísimo!')] },
  { nombre: 'El duende travieso', nuevo: '¡Cuidado con los regalos!', par: 420, recado: 'zanahoria', sorpresas: { 1: 'duende' }, cartas: [
    c('Lucas', 5, 'osito', 'marron', 'un osito marrón', 'De noche me da un poquito de miedo. ¿Me traes un osito MARRÓN que me cuide?', 'Está en PELUCHES, el ala rosa.', 'Ya no tengo miedo. Bueno, el osito un poquito.'),
    c('Valentina', 8, 'guitarra', 'naranja', 'una guitarra naranja', 'Voy a tener una banda con mi gato. Necesito una guitarra NARANJA. El gato ya canta.', 'Está en MÚSICA, el ala amarilla.', 'Primer concierto: mañana. El gato está nervioso.')] },
  { nombre: 'La fábrica de galletas', nuevo: '3 juguetes y a hornear', par: 560, recado: 'galletas', cartas: [
    c('Tomás', 6, 'camion', 'rojo', 'un camión rojo', 'Colecciono piedras y pesan mucho. Quiero un camión ROJO para llevarlas.', 'Está en VEHÍCULOS, el ala roja.', '¡Ya cargué 43 piedras! Mamá dice que afuera.'),
    c('Isabella', 6, 'castillo', 'morado', 'un castillo morado', 'Quiero un castillo MORADO. Mi hermano puede ser el dragón.', 'Está en MUÑECAS, el ala morada.', 'El dragón se quedó dormido en la puerta.'),
    c('Olivia', 8, 'pinguino', 'azul', 'un pingüino azul', 'Es un pájaro que no vuela y siempre va elegante. Que tenga la bufanda AZUL.', 'Es blandito: busca en el ala rosa.', 'Lo metí un rato en la nevera para que se sienta en casa.')] },
  { nombre: 'Taller de reparación', nuevo: 'Un juguete llega roto', par: 560, recado: 'bola', sorpresas: { 1: 'roto' }, cartas: [
    c('Thiago', 7, 'cohete', 'rojo', 'un cohete rojo', 'No es un avión, pero sube más alto. Cuenta 3, 2, 1… y lo quiero ROJO.', 'Busca donde todo tiene alas o motores.', '¡Llegamos a la Luna! Había queso.', 1),
    c('Camila', 9, 'robot', 'azul', 'un robot azul', 'Quiero un amigo de metal que me ayude con la tarea. AZUL, por favor.', 'Busca en el ala verde.', 'La tarea la hizo mal, pero me hizo reír.'),
    c('Diego', 9, 'patineta', 'azul', 'una patineta azul', 'Tiene cuatro ruedas, pero no tiene motor ni volante. Me subo de pie. Es AZUL.', 'No está con los vehículos: busca en el ala verde.', '¡Solo me caí dos veces!', 1)] },
  { nombre: 'Se fue la luz', nuevo: 'A oscuras en el taller', par: 600, recado: 'leche', sorpresas: { 1: 'apagon', 2: 'duende' }, cartas: [
    c('Martina', 6, 'unicornio', 'rosa', 'un unicornio rosa', 'Parece un caballo, pero es mucho más mágico. ROSA, como mis zapatos.', 'Vive cerca de los castillos.', 'Le conté mi secreto y no se lo dijo a nadie.', 1),
    c('Benjamín', 4, 'tambor', 'verde', 'un tambor verde', 'Pum, pum, pum. VERDE. Mamá dice que mejor no, pero yo digo que sí.', 'Escucha: suena en el ala amarilla.', '¡PUM PUM PUM! (Mamá te manda saludos)', 1),
    c('Renata', 5, 'conejo', 'rosa', 'un conejo rosa', 'Tiene orejas largas, es muy blandito y come zanahorias. ¡ROSA, por favor!', 'Busca donde todo se puede abrazar.', 'Se llama Don Orejas y ya tiene novia.', 1)] },
  { nombre: 'Víspera', nuevo: '4 juguetes', par: 780, recado: 'galletas', sorpresas: { 0: 'roto', 2: 'duende' }, cartas: [
    c('Joaquín', 7, 'carro', 'amarillo', 'un carro amarillo', 'Hago carreras en el pasillo contra mi primo. Necesito un carro AMARILLO, que son los más rápidos.', 'Está en el ala roja.', '¡Le gané! Tres veces.'),
    c('Antonella', 9, 'trompeta', 'dorado', 'una trompeta dorada', 'Quiero despertar a toda mi familia en Navidad con una trompeta DORADA.', 'Está en el ala amarilla.', 'Los desperté a las 5. Fue perfecto.'),
    c('Bruno', 6, 'rompecabezas', 'azul', 'un rompecabezas azul', 'Se arma, pero no es un robot. Tiene cien piezas y siempre se pierde una. De caja AZUL.', 'Busca en el ala verde.', 'La pieza perdida la tenía el perro.', 1),
    c('Mía', 5, 'osito', 'blanco', 'un osito blanco', 'Es como un osito polar, pero chiquito, para que no me coma. BLANCO.', 'Busca en el ala rosa.', 'Le puse Nieve. ¡Gracias, elfo!')] },
  { nombre: 'Nochebuena', nuevo: 'La gran noche: ¡todo a la vez!', par: 900, recado: 'galleta', sorpresas: { 0: 'apagon', 1: 'roto', 3: 'duende' }, cartas: [
    c('Martín', 7, 'helicoptero', 'naranja', 'un helicóptero naranja', 'Vuela y se puede quedar quieto en el aire. NARANJA, como los de rescate.', 'Está donde todo vuela.', '¡Rescaté a mi hermana del sofá!', 1),
    c('Gael', 5, 'tren', 'verde', 'un tren verde', 'Chucu chucu. Quiero uno VERDE para que dé vueltas al árbol.', 'Está en el ala roja.', 'Ya dio 100 vueltas. Las conté.'),
    c('Lucía', 6, 'muneca', 'azul', 'una muñeca azul', 'Es una amiga con corona, para tomar el té. Su vestido es AZUL como el cielo.', 'Vive cerca de los castillos.', 'Tomamos té. Pidió dos galletas.', 1),
    c('Amelia', 8, 'robot', 'rojo', 'un robot rojo', 'Quiero uno que baile conmigo. ROJO. Yo le enseño los pasos.', 'Busca en el ala verde.', '¡Baila mejor que mi papá!')] },
];
export const RECADOS = {
  galleta: { obj: 'Llévale una galleta a Santa', pide: '¡Jo, jo, jo! Tengo hambre. ¿Me traes una galleta de la cocina?' },
  leche: { obj: 'Llévale un vaso de leche a Santa', pide: '¡Qué sed! Tráeme un vaso de leche de la cocina, por favor.' },
  lena: { obj: 'Echa un tronco a la chimenea', pide: '¡Brrr! Se está apagando el fuego. Echa un tronco a la chimenea.' },
  zanahoria: { obj: 'Dale una zanahoria a un reno', pide: 'Los renos tienen hambre. Toma una zanahoria de la caja y dásela.' },
  bola: { obj: 'Cuelga la bola dorada en el árbol', pide: 'Al árbol le falta su bola dorada. Está junto a la cocina.' },
  galletas: { obj: 'Hornea 3 galletas en la fábrica', pide: '¡Faltan galletas para el viaje! Ve a la fábrica y hornea tres.' },
};
export const PAPELES = [['#d3202c', '#ffd34d'], ['#1f8a45', '#f7f3ea'], ['#2559c9', '#e8eefc'], ['#f7f0e2', '#d3202c']];

// Preguntas que puedes hacerle a Santa y lo que responde.
export const CHARLA = [
  ['¿Cómo repartes todo en una noche?', ['Los renos corren, el tiempo se estira y yo no paro a descansar. ¡Y con buenos elfos, claro!', 'Sigo a la noche por todo el planeta. Mientras en un país amanece, en otro apenas se duermen.']],
  ['¡Cuéntame un chiste!', ['¿Qué le dice un árbol de Navidad a otro? ¡Qué bolas más bonitas tienes! ¡Jo, jo, jo!', '¿Qué hace un reno en el gimnasio? ¡Cuernos y abdominales!', '¿Por qué entro por la chimenea? ¡Porque el timbre despierta al perro!', '¿Qué le pasó al muñeco de nieve en la playa? ¡Se le fue el estrés… y lo demás!']],
  ['¿Cómo se llaman los renos?', ['Adelante va el de la nariz roja. Es tímido, pero sin él no veo nada. ¡Acércate y te va a mirar!', 'Cada uno tiene su nombre y su carácter. El de atrás a la izquierda se come mis guantes.']],
  ['¿Qué quieres tú de regalo?', ['¡Unas medias nuevas! Todo el mundo me deja galletas, y nadie piensa en mis pies.', 'Ver la cara de cada niño mañana. Eso no cabe en ninguna caja.']],
  ['¿Cuántas galletas te comes?', ['Una por casa. ¡No hagas la cuenta! El cinturón ya la hizo.', 'Las que me dejan… y las que encuentro. ¡Jo, jo!']],
  ['¿Lo estoy haciendo bien?', ['¡De maravilla! Hay elfos con doscientos años que envuelven peor que tú.', 'Mira ese trineo: cada regalo que subes es una sonrisa. Yo diría que muy bien.']],
  ['¿Quién es el duende travieso?', ['¡Ah, ese! No es malo: solo quiere jugar. Si se lleva un regalo, síguelo. Se cansa rápido.', 'Era aprendiz de elfo. Lo suyo no era envolver… era desenvolver.']],
  ['¿Hay secretos en el taller?', ['Dicen que hay doce campanitas doradas escondidas. Yo no te dije nada.', 'Afuera, junto a la nieve, los elfos juegan a la puntería cuando no miro. Sí miro.']],
  ['¿Y los que se portaron mal?', ['Nadie se porta mal todo el año. Siempre hay algo bueno que anotar en la lista.', 'Antes daba carbón. Ahora doy otra oportunidad: pesa menos.']],
  ['¿Tienes frío?', ['¿Con esta barba? ¡Jamás! Es la mejor bufanda del mundo.', 'Solo cuando se apaga la chimenea. ¡Échale un ojo a la leña!']],
  ['¿Cuántos años tienes?', ['Deja de contarlos y se te quedan pequeños. Es mi truco.', 'Más que el árbol y menos que la nieve.']],
  ['¿Me das un abrazo?', ['¡Ven acá, elfo! ¡Jo, jo, jo! El taller no sería igual sin ti.', '¡Claro que sí! Y mañana, uno para tu familia de mi parte.']],
];
// Lo que dicen los elfos cuando te acercas.
export const ELFOS = ['¡Hola, compañero!', '¡Ya casi es Navidad!', '¿Probaste las galletas?', '¡Qué buen traje!', '¡Vamos, que se hace tarde!', 'Santa está de buen humor hoy.', '¡Tic, tac! ¡A envolver!', '¿Oíste una campanita?', 'Me duele el dedo del martillo.', 'El duende me escondió las tijeras.', '¡Feliz casi Navidad!', 'Shhh, estoy cantando bajito.'];

// Vestuario. precio 0 = gratis. Los de pago todavía no se pueden comprar: falta conectar la tienda.
export const SKINS = {
  elfo: { verde: ['Elfo clásico', 0], rojo: ['Elfo rojo', 0], azul: ['Elfo azul', 0], jengibre: ['Galleta de jengibre', 1], hielo: ['Copo de nieve', 1], renito: ['Reno ayudante', 1], dorado: ['Elfo dorado', 1] },
  santa: { rojo: ['Santa clásico', 0], verde: ['Santa antiguo', 1], hielo: ['Santa de hielo', 1], playa: ['Santa en la playa', 1], dorado: ['Santa dorado', 1] },
};
