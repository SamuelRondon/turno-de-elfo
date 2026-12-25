// Todo el contenido editable: alas, juguetes, cartas y turnos.
export const COL = { rojo: '#e0252f', azul: '#2f74e8', verde: '#2fae52', amarillo: '#ffc72e', rosa: '#ff7fb5', morado: '#9455e0', blanco: '#f7f3ea', marron: '#a8683a', dorado: '#f2b430', naranja: '#ff8a2b', jengibre: '#b5713a', hielo: '#8fd0f5', renito: '#8f5a33', nieve: '#eef6ff', feria: '#7a35b8', trasto: '#3d1a5c' };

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
// oculto: la carta es una adivinanza y no lleva dibujo. gracias: la nota que se lee al terminar el turno. s: lo que comenta Santa al ver el juguete.
const c = (nino, edad, j, color, pide, texto, pista, gracias, s, oculto) => ({ nino, edad, j, color, pide, texto, pista, gracias, s, oculto });
// sorpresas: { número de carta: 'roto' | 'duende' | 'apagon' }. especial: misión única del turno, va en lugar del recado.
export const TURNOS = [
  { nombre: 'Tu primer día', nuevo: 'Un regalo: lee, busca, envuelve', recado: 'galleta', intro: '¡Qué elegante! Hoy es fácil: un solo regalo. La carta te espera en el correo.', fin: '¡Tu primer regalo! Nunca se olvida.', cartas: [
    c('Sofía', 6, 'muneca', 'rosa', 'una muñeca rosa', 'Me porté bien casi todo el año. Quiero una muñeca con vestido ROSA. Ya le tengo una camita lista.', 'Está en MUÑECAS, el ala morada.', '¡Duerme en su camita, al lado de la mía!', '¡Esa es! «Casi todo el año», dice. Me gusta la gente honesta.')] },
  { nombre: 'Llega el correo', nuevo: '2 regalos', recado: 'lena', intro: 'Hoy son dos regalos. No salgo hasta que los dos estén en el saco.', fin: 'Dos casas, dos sonrisas. ¡Vamos, renos!', cartas: [
    c('Mateo', 7, 'avion', 'azul', 'un avión azul', 'Mi papá trabaja lejos. Con un avión AZUL puedo ir a visitarlo cuando quiera.', 'Está en AVIONES, el ala azul.', '¡Papá llegó hoy! Volamos el avión juntos.', '¡Perfecto! Y no se lo digas, pero su papá ya viene en camino.'),
    c('Emma', 8, 'rompecabezas', 'verde', 'un rompecabezas verde', 'Mi abuela y yo armamos rompecabezas los domingos. Nos falta uno de caja VERDE.', 'Está en JUEGOS, el ala verde.', 'La abuela dice que le hiciste trampa: ¡es dificilísimo!', '¡Ese mismo! Su abuela me pedía rompecabezas a mí hace sesenta años.')] },
  { nombre: 'El duende travieso', nuevo: '3 regalos y un ladrón', recado: 'zanahoria', sorpresas: { 1: 'duende' }, intro: 'Hoy son tres regalos. Y ojo: anda suelto un duende con las manos muy largas.', fin: 'Tres de tres, ¡y el duende con las manos vacías!', cartas: [
    c('Lucas', 5, 'osito', 'marron', 'un osito marrón', 'De noche me da un poquito de miedo. ¿Me traes un osito MARRÓN que me cuide?', 'Está en PELUCHES, el ala rosa.', 'Ya no tengo miedo. Bueno, el osito un poquito.', '¡Buen guardián! Ese osito no duerme, solo disimula.'),
    c('Valentina', 8, 'guitarra', 'naranja', 'una guitarra naranja', 'Voy a tener una banda con mi gato. Necesito una guitarra NARANJA. El gato ya canta.', 'Está en MÚSICA, el ala amarilla.', 'Primer concierto: mañana. El gato está nervioso.', '¡Qué linda! Escuché cantar a ese gato. Mejor que toque fuerte.'),
    c('Nicolás', 7, 'carro', 'azul', 'un carro azul', 'Mi abuelo arregla carros de verdad. Quiero uno AZUL para trabajar a su lado.', 'Está en VEHÍCULOS, el ala roja.', 'El abuelo le cambió el aceite. Era de mentira, pero igual.', '¡Ese es! Ya van a ser dos mecánicos en esa casa.')] },
  { nombre: 'La fábrica de galletas', nuevo: '3 regalos, horno… ¡y un robo!', recado: 'galletas', pista: 0, intro: 'Tres regalos hoy. ¡Y huele a masa! Prepárate, que al final hay que hornear.', fin: 'Hoy reparto de memoria, sin mi lista. ¡Mañana buscamos a ese ladrón!', cartas: [
    c('Tomás', 6, 'camion', 'rojo', 'un camión rojo', 'Colecciono piedras y pesan mucho. Quiero un camión ROJO para llevarlas.', 'Está en VEHÍCULOS, el ala roja.', '¡Ya cargué 43 piedras! Mamá dice que afuera.', '¡Ese aguanta! El año pasado me regaló una piedra. La tengo en mi mesa.'),
    c('Isabella', 6, 'castillo', 'morado', 'un castillo morado', 'Quiero un castillo MORADO. Mi hermano puede ser el dragón.', 'Está en MUÑECAS, el ala morada.', 'El dragón se quedó dormido en la puerta.', '¡Digno de una reina! Pobre hermano, siempre le toca ser el dragón.'),
    c('Olivia', 8, 'pinguino', 'azul', 'un pingüino azul', 'Es un pájaro que no vuela y siempre va elegante. Que tenga la bufanda AZUL.', 'Es blandito: busca en el ala rosa.', 'Lo metí un rato en la nevera para que se sienta en casa.', '¡El más elegante del taller! Después de mí, claro.')] },
  { nombre: 'Taller de reparación', nuevo: '3 regalos y otra pista del ladrón', recado: 'bola', pista: 1, sorpresas: { 1: 'roto' }, intro: 'Tres regalos y dos adivinanzas. Ten el martillo cerca, por si acaso.', fin: 'El duende tiene un plan para mañana… ¡Pero nosotros también!', cartas: [
    c('Thiago', 7, 'cohete', 'rojo', 'un cohete rojo', 'No es un avión, pero sube más alto. Cuenta tres, dos, uno… y lo quiero ROJO.', 'Busca donde todo tiene alas o motores.', '¡Llegamos a la Luna! Había queso.', '¡Adivinaste! Si llega a la Luna, que me traiga queso.', 1),
    c('Camila', 9, 'robot', 'azul', 'un robot azul', 'Quiero un amigo de metal que me ayude con la tarea. AZUL, por favor.', 'Busca en el ala verde.', 'La tarea la hizo mal, pero me hizo reír.', '¡Ese es! Ojalá sepa restar, porque yo no.'),
    c('Diego', 9, 'patineta', 'azul', 'una patineta azul', 'Tiene cuatro ruedas, pero no tiene motor ni volante. Me subo de pie. Es AZUL.', 'No está con los vehículos: busca en el ala verde.', '¡Solo me caí dos veces!', '¡Muy listo! La probé anoche. No preguntes por qué cojeo.', 1)] },
  { nombre: 'Se fue la luz', nuevo: 'Misión especial: ¡persecución en el cielo!', especial: 'caza', sorpresas: { 1: 'apagon' }, intro: 'Cuatro regalos. Y según su plan, hoy ataca el duende. ¡Ojo con las luces!', fin: '¡Todos a casa! Y Trasto ya está buscando lápiz y papel.', cartas: [
    c('Martina', 6, 'unicornio', 'rosa', 'un unicornio rosa', 'Parece un caballo, pero es mucho más mágico. ROSA, como mis zapatos.', 'Vive cerca de los castillos.', 'Le conté mi secreto y no se lo dijo a nadie.', '¡Ese! Los unicornios existen. Lo que pasa es que son tímidos.', 1),
    c('Benjamín', 4, 'tambor', 'verde', 'un tambor verde', 'Pum, pum, pum. VERDE. Mamá dice que mejor no, pero yo digo que sí.', 'Escucha: suena en el ala amarilla.', '¡Pum, pum, pum! Mamá te manda saludos.', '¡Un tambor! A la mamá le dejo tapones para los oídos.', 1),
    c('Renata', 5, 'conejo', 'rosa', 'un conejo rosa', 'Tiene orejas largas, es muy blandito y come zanahorias. ¡ROSA, por favor!', 'Busca donde todo se puede abrazar.', 'Se llama Don Orejas y ya tiene novia.', '¡Qué suave! Escóndelo de los renos, que comen lo mismo.', 1),
    c('Samuel', 8, 'avion', 'amarillo', 'un avión amarillo', 'Tiene alas, pero no plumas. Lo quiero AMARILLO, para verlo desde el patio.', 'Está donde todo vuela.', 'Aterrizó en la sopa. Aterrizaje perfecto.', '¡Ese es! Que no se cruce con mi trineo, que yo no freno.', 1)] },
  { nombre: 'El regalo gigante', nuevo: 'Misión especial: ¡empújalo!', especial: 'gigante', intro: 'Llegó una carta escrita en morado, ¡y yo sé de quién es! Y prepárate, que hoy hay algo enorme.', fin: '¡Agárrense, renos, que hoy pesamos el doble!', cartas: [
    c('Pablo', 6, 'tren', 'rojo', 'un tren rojo', 'Mi cuarto es la estación y mi cama es el túnel. Solo falta el tren. ¡ROJO!', 'Está en VEHÍCULOS, el ala roja.', 'El tren de las ocho salió a las nueve. Había gato en la vía.', '¡Chu, chu! Siempre quise ser maquinista.'),
    c('Elena', 7, 'castillo', 'azul', 'un castillo azul', 'Vivo en un piso muy chiquito. Con un castillo AZUL voy a tener veinte cuartos.', 'Está en MUÑECAS, el ala morada.', 'Hoy durmió toda la familia en el castillo. Bueno, los dedos.', '¡Con torre y todo! Me pido el cuarto de arriba.'),
    c('Trasto', 312, 'patineta', 'morado', 'una patineta morada', 'Es mi primera carta. Perdón por lo de la lista. ¿Me traes una patineta MORADA? Prometo no robarla.', 'Está en JUEGOS, el ala verde.', '¡Mi primer regalo! No lo suelto nunca. ¡Ji, ji!', '¡Morada, cómo no! Trescientos años esperando su primer regalo. ¡Ya era hora!')] },
  { nombre: 'El regalo diminuto', nuevo: 'Misión especial: ¡te encoges!', especial: 'mini', sorpresas: { 1: 'roto' }, intro: 'Ayer fue lo más grande. Hoy, lo más chiquito que he entregado en mi vida.', fin: 'El regalo más chiquito va en mi bolsillo. ¡Que no se me caiga!', cartas: [
    c('Julieta', 5, 'conejo', 'blanco', 'un conejo blanco', 'Mi conejo de verdad se siente solo. ¿Le traes un amigo BLANCO?', 'Está en PELUCHES, el ala rosa.', 'Ya son mejores amigos. Uno habla más que el otro.', '¡Un amigo para un amigo! Esa es mi clase de carta.'),
    c('Emilio', 9, 'guitarra', 'rojo', 'una guitarra roja', 'Escribí una canción para mi mamá. Me falta con qué tocarla. ROJA, si se puede.', 'Está en MÚSICA, el ala amarilla.', 'Mamá lloró. Dice que de alegría.', '¡Qué buen hijo! Que alguien me pase un pañuelo.'),
    c('Abril', 8, 'cohete', 'morado', 'un cohete morado', 'Quiero ser astronauta y hay que empezar temprano. Un cohete MORADO, por favor.', 'Está en AVIONES, el ala azul.', 'Despegue exitoso. La lámpara, no tanto.', '¡Tres, dos, uno! Esa niña va a llegar lejos.')] },
  { nombre: 'Víspera', nuevo: '4 regalos y mucha prisa', recado: 'galletas', sorpresas: { 0: 'roto', 2: 'duende' }, intro: '¡Mañana es la gran noche! Cuatro regalos y ni un minuto que perder.', fin: '¡Vuelvo enseguida! Mañana te necesito descansado.', cartas: [
    c('Joaquín', 7, 'carro', 'amarillo', 'un carro amarillo', 'Hago carreras en el pasillo contra mi primo. Necesito un carro AMARILLO, que son los más rápidos.', 'Está en el ala roja.', '¡Le gané! Tres veces.', '¡El más rápido! Aunque el primo pidió otro igual.'),
    c('Antonella', 9, 'trompeta', 'dorado', 'una trompeta dorada', 'Quiero despertar a toda mi familia en Navidad con una trompeta DORADA.', 'Está en el ala amarilla.', 'Los desperté a las 5. Fue perfecto.', '¡Esa familia no va a dormir hasta enero!'),
    c('Bruno', 6, 'rompecabezas', 'azul', 'un rompecabezas azul', 'Se arma, pero no es un robot. Tiene cien piezas y siempre se pierde una. De caja AZUL.', 'Busca en el ala verde.', 'La pieza perdida la tenía el perro.', '¡Bien pensado! Revisé la caja: están las cien. Creo.', 1),
    c('Mía', 5, 'osito', 'blanco', 'un osito blanco', 'Es como un osito polar, pero chiquito, para que no me coma. BLANCO.', 'Busca en el ala rosa.', 'Le puse Nieve. ¡Gracias, elfo!', '¡Ese! Mi vecino es un oso polar. Se parecen un montón.')] },
  { nombre: 'Nochebuena', nuevo: '5 regalos: ¡todo a la vez!', recado: 'leche', sorpresas: { 0: 'apagon', 1: 'roto', 3: 'duende' }, intro: '¡Llegó la noche, elfo! Cinco regalos, y el mundo entero esperando. ¿Listo?', fin: '¡Feliz Navidad a todos, y a ti el primero!', cartas: [
    c('Martín', 7, 'helicoptero', 'naranja', 'un helicóptero naranja', 'Vuela y se puede quedar quieto en el aire. NARANJA, como los de rescate.', 'Está donde todo vuela.', '¡Rescaté a mi hermana del sofá!', '¡Al rescate! Si me quedo sin renos, ya sé a quién llamar.', 1),
    c('Gael', 5, 'tren', 'verde', 'un tren verde', 'Chucu, chucu. Quiero uno VERDE para que dé vueltas al árbol.', 'Está en el ala roja.', 'Ya dio 100 vueltas. Las conté.', '¡Como el nuestro! Mira cómo da vueltas al árbol.'),
    c('Lucía', 6, 'muneca', 'azul', 'una muñeca azul', 'Es una amiga con corona, para tomar el té. Su vestido es AZUL como el cielo.', 'Vive cerca de los castillos.', 'Tomamos té. Pidió dos galletas.', '¡Su majestad! Con dos de azúcar, por favor.', 1),
    c('Amelia', 8, 'robot', 'rojo', 'un robot rojo', 'Quiero uno que baile conmigo. ROJO. Yo le enseño los pasos.', 'Busca en el ala verde.', '¡Baila mejor que mi papá!', '¡Ese tiene ritmo! Yo solo muevo la barriga.'),
    c('Simón', 6, 'camion', 'verde', 'un camión verde', 'Es el último regalo que falta en mi calle. Un camión VERDE, para repartir como Santa.', 'Está en VEHÍCULOS, el ala roja.', 'Repartí galletas a todos los vecinos. ¡Jo, jo, jo!', '¡El último de la noche! Y miren: quiere ser como yo.')] },
];
export const RECADOS = {
  galleta: { obj: 'Llévale una galleta a Santa', pide: 'El saco está lleno, ¡pero yo estoy vacío! ¿Me traes una galleta de la cocina?', gracias: '¡Qué delicia! Crujiente por fuera y suave por dentro. Como yo.' },
  leche: { obj: 'Llévale un vaso de leche a Santa', pide: 'Tanto susto me dio sed. Tráeme un vaso de leche de la cocina, por favor.', gracias: '¡Ah, fresquita! ¿Tengo bigote blanco? Siempre lo tengo.' },
  lena: { obj: 'Echa un tronco a la chimenea', pide: '¡Uy, qué frío! El fuego se está apagando. Echa un tronco a la chimenea, que se me congela la barba.', gracias: '¡Eso es! Ya siento los dedos de los pies. Los diez.' },
  zanahoria: { obj: 'Dale una zanahoria a un reno', pide: 'Los renos no vuelan con la panza vacía. Toma una zanahoria de la caja y dásela a uno.', gracias: '¡Mira qué contento! Con eso vuela hasta la China.' },
  bola: { obj: 'Cuelga la bola dorada en el árbol', pide: 'Al árbol le falta su bola dorada. Está junto a la cocina. ¡Cuélgala tú!', gracias: '¡Qué hermoso! Ahora sí parece Navidad.' },
  galletas: { obj: 'Hornea 3 galletas en la fábrica', pide: '¡Faltan galletas para el viaje! Ve a la fábrica y hornea tres. Yo pruebo una, para control de calidad.', gracias: '¡Recién horneadas! Eres todo un panadero. Bueno, ya quedan dos.' },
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
export const ELFOS = ['¡Hola, compañero!', '¡Ya casi es Navidad!', '¿Probaste las galletas?', '¡Qué buen traje!', '¡Vamos, que se hace tarde!', 'Santa está de buen humor hoy.', '¡Tic, tac! ¡A envolver!', '¿Oíste una campanita?', 'Me duele el dedo del martillo.', 'El duende me escondió las tijeras.', '¡Feliz casi Navidad!', 'Silencio, que estoy cantando bajito.'];

// Vestuario. precio 0 = gratis. Los de pago todavía no se pueden comprar: falta conectar la tienda.
export const SKINS = {
  elfo: { verde: ['Elfo clásico', 0], rojo: ['Elfo rojo', 0], azul: ['Elfo azul', 0], nieve: ['Campeón de nieve', 0, 'Dale a las 5 dianas de nieve, afuera del taller', 'Premio: 5 dianas'], trasto: ['Amigo de Trasto', 0, 'Rescata al duende en el turno 6', 'Premio: turno 6'], feria: ['Rey de la feria', 0, 'Gana una estrella en los 5 minijuegos', 'Premio: la feria'], jengibre: ['Galleta de jengibre', 1], hielo: ['Copo de nieve', 1], renito: ['Reno ayudante', 1], dorado: ['Elfo dorado', 1] },
  santa: { rojo: ['Santa clásico', 0], verde: ['Santa antiguo', 1], hielo: ['Santa de hielo', 1], playa: ['Santa en la playa', 1], dorado: ['Santa dorado', 1] },
};

// Los minijuegos. tiempo: segundos (0 = sin reloj). metas: puntos para 1, 2 y 3 estrellas. pc: ayuda propia del teclado y mouse.
export const FERIA = {
  renos: { nombre: 'Renos hambrientos', color: '#1f7a40', tiempo: 50, metas: [10, 22, 36], uno: 'punto', varios: 'puntos', nuevo: 'Dale a cada reno lo que pide', ayuda: 'Toma la comida y lánzasela al reno que la pide', pc: 'Clic en la cesta (o teclas 1, 2 y 3) y clic en el reno' },
  nieve: { nombre: 'Guerra de nieve', color: '#2559c9', tiempo: 50, metas: [10, 20, 32], uno: 'punto', varios: 'puntos', nuevo: 'Duendes contra ti: ¡apunta!', ayuda: '¡Dales con la nieve! Aprieta, lanza y esquiva', pc: '¡Clic para lanzar! Muévete para esquivar' },
  topos: { nombre: 'Tapa-duendes', color: '#7a35b8', tiempo: 45, metas: [12, 26, 42], uno: 'golpe', varios: 'golpes', nuevo: 'Martillo en mano. ¡Al pingüino no!', ayuda: '¡Martillazo a los duendes! A los pingüinos no', pc: '¡Clic en los duendes! A los pingüinos no' },
  eco: { nombre: 'El eco de las campanas', color: '#a86a00', tiempo: 0, metas: [3, 5, 8], uno: 'melodía', varios: 'melodías', nuevo: 'Escucha y repite la melodía', ayuda: 'Escucha la melodía y repítela' },
  lluvia: { nombre: 'Lluvia de regalos', color: '#b81a26', tiempo: 45, metas: [12, 22, 34], uno: 'punto', varios: 'puntos', nuevo: 'Atrapa regalos, esquiva el carbón', ayuda: 'Atrápalos con las manos. ¡El carbón no!', pc: 'Pasa la mira por los regalos. ¡El carbón no!' },
};
// ¿Ya ganó este traje de premio?
export const ganado = (id, p) => id === 'nieve' ? !!p.dianas : id === 'trasto' ? !!p.trasto : id === 'feria' ? Object.keys(FERIA).every(k => p.feria?.[k]?.e > 0) : true;
