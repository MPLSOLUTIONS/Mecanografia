// Niveles y generación de los ejercicios.
(function (g) {
  // Los id se guardan con los avances: no cambiarlos aunque se reordenen los niveles.
  // `etapa` va en el nivel que la empieza. `largo` son los caracteres por ejercicio del primer y del último nivel de la etapa.
  const NIVELES = [
    { id: 'inicio', etapa: 'Movilidad de dedos', nombre: 'Primeras teclas', nuevas: 'fjdk', tipo: 'patrones', precision: 85, ppm: 6 },
    { id: 'base', nombre: 'Fila guía completa', nuevas: 'aslñ', tipo: 'mixto', precision: 88, ppm: 8 },
    { id: 'gh', nombre: 'Al centro', nuevas: 'gh', tipo: 'mixto', precision: 88, ppm: 9 },
    { id: 'ei', nombre: 'Subir con los medios', nuevas: 'ei', tipo: 'mixto', precision: 90, ppm: 10 },
    { id: 'ru', nombre: 'Subir con los índices', nuevas: 'ru', tipo: 'palabras', precision: 90, ppm: 11 },
    { id: 'ty', nombre: 'Estirar los índices', nuevas: 'ty', tipo: 'palabras', precision: 90, ppm: 12 },
    { id: 'wqop', nombre: 'Fila superior completa', nuevas: 'opqw', tipo: 'palabras', precision: 90, ppm: 13 },
    { id: 'vbnm', nombre: 'Bajar con los índices', nuevas: 'nmvb', tipo: 'palabras', precision: 91, ppm: 14 },
    { id: 'cxz', nombre: 'Fila inferior completa', nuevas: 'cxz,.', tipo: 'palabras', precision: 91, ppm: 15 },
    { id: 'anulares', nombre: 'Meñiques y anulares', nuevas: 'qazwsxolpñ', muestra: 'q a z w s x o l p ñ', tipo: 'patrones', precision: 91, ppm: 15 },
    { id: 'alternadas', nombre: 'Manos alternadas', nuevas: '', muestra: 'Una letra con cada mano', tipo: 'lista', precision: 91, ppm: 15 },
    { id: 'filas', nombre: 'Repaso de las tres filas', nuevas: '', muestra: 'Todas las letras, sin tildes', tipo: 'lista', precision: 91, ppm: 16 },
    { id: 'tildes', etapa: 'Todo el teclado', nombre: 'Tildes', nuevas: 'áéíóúü', tipo: 'palabras', precision: 92, ppm: 16 },
    { id: 'mayusculas', nombre: 'Mayúsculas', nuevas: 'ABC', muestra: 'Mayúsculas', tipo: 'nombres', precision: 92, ppm: 18 },
    { id: 'signos', nombre: 'Signos', nuevas: '¿?¡!:;', tipo: 'signos', precision: 93, ppm: 20 },
    { id: 'numeros', nombre: 'Números', nuevas: '0123456789', tipo: 'numeros', precision: 93, ppm: 20 },
    { id: 'simbolos', nombre: 'Símbolos', nuevas: '', muestra: '$ % & / ( ) = +', tipo: 'simbolos', precision: 93, ppm: 20 },
    { id: 'usadas', nombre: 'Palabras más usadas', nuevas: '', muestra: 'Las que más se repiten en español', tipo: 'lista', precision: 93, ppm: 21 },
    { id: 'combinaciones', nombre: 'Combinaciones frecuentes', nuevas: '', muestra: 'que ción str rr ll', tipo: 'combinaciones', precision: 93, ppm: 21 },
    { id: 'teclado', nombre: 'Todo el teclado', nuevas: '', muestra: 'Letras, números y signos juntos', tipo: 'mezcla', precision: 93, ppm: 22 },
    { id: 'dia', etapa: 'Frases típicas', largo: [140, 160], nombre: 'Frases del día a día', nuevas: '', muestra: 'Frases cortas', tipo: 'frases', precision: 94, ppm: 24 },
    { id: 'preguntas', nombre: 'Preguntas y respuestas', nuevas: '', muestra: '¿Qué hora es? Casi las nueve.', tipo: 'frases', precision: 94, ppm: 25 },
    { id: 'trabajo', nombre: 'Mensajes de trabajo', nuevas: '', muestra: 'Correos de oficina', tipo: 'frases', precision: 94, ppm: 26 },
    { id: 'refranes', nombre: 'Refranes', nuevas: '', muestra: 'Dichos populares', tipo: 'frases', precision: 94, ppm: 27 },
    { id: 'frases', nombre: 'Frases', nuevas: '', muestra: 'Todo el teclado', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'dialogos', nombre: 'Diálogos', nuevas: '', muestra: 'Comillas, dos puntos y exclamaciones', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'viajes', etapa: 'Temas: versión básica', largo: [170, 210], nombre: 'Viajes', nuevas: '', muestra: 'Rutas, hoteles y aeropuertos', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'cocina', nombre: 'Cocina', nuevas: '', muestra: 'Recetas y consejos', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'deportes', nombre: 'Deportes', nuevas: '', muestra: 'Partidos y entrenamiento', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'familia', nombre: 'Familia y hogar', nuevas: '', muestra: 'La casa y quienes viven en ella', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'naturaleza', nombre: 'Naturaleza y animales', nuevas: '', muestra: 'Bosques, mares y especies', tipo: 'frases', precision: 94, ppm: 29 },
    { id: 'ciencia', nombre: 'Ciencia y espacio', nuevas: '', muestra: 'Planetas, luz y experimentos', tipo: 'frases', precision: 94, ppm: 29 },
    { id: 'historia', nombre: 'Historia', nuevas: '', muestra: 'Pueblos, inventos y fechas', tipo: 'frases', precision: 94, ppm: 29 },
    { id: 'estudios', nombre: 'Estudios', nuevas: '', muestra: 'Clases, pruebas y apuntes', tipo: 'frases', precision: 94, ppm: 29 },
    { id: 'transporte', nombre: 'Transporte y ciudad', nuevas: '', muestra: 'Calles, buses y metro', tipo: 'frases', precision: 94, ppm: 29 },
    { id: 'geografia', nombre: 'Geografía', nuevas: '', muestra: 'Países, ríos y montañas', tipo: 'frases', precision: 94, ppm: 30 },
    { id: 'tecnologia', nombre: 'Tecnología', nuevas: '', muestra: 'Equipos, claves y programas', tipo: 'frases', precision: 94, ppm: 30 },
    { id: 'salud', nombre: 'Salud y bienestar', nuevas: '', muestra: 'Descanso, postura y hábitos', tipo: 'frases', precision: 94, ppm: 30 },
    { id: 'ambiente', nombre: 'Medio ambiente', nuevas: '', muestra: 'Agua, energía y reciclaje', tipo: 'frases', precision: 94, ppm: 30 },
    { id: 'negocios', nombre: 'Negocios y emprendimiento', nuevas: '', muestra: 'Ventas, clientes y costos', tipo: 'frases', precision: 94, ppm: 30 },
    { id: 'arte', nombre: 'Arte, música y cine', nuevas: '', muestra: 'Canciones, cuadros y películas', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'dinero', nombre: 'Dinero y compras', nuevas: '', muestra: 'Cuentas, ofertas y ahorro', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'juegos', nombre: 'Videojuegos y pasatiempos', nuevas: '', muestra: 'Partidas, cartas y colecciones', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'mitos', nombre: 'Mitos y leyendas', nuevas: '', muestra: 'Héroes, monstruos y dioses', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'tramites', nombre: 'Trámites y leyes', nuevas: '', muestra: 'Contratos, firmas y oficinas', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'chile', nombre: 'Chile y sus costumbres', nuevas: '', muestra: 'Fiestas, comidas y lugares', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'largas', etapa: 'Frases y textos largos', largo: [220, 280], nombre: 'Frases largas', nuevas: '', muestra: 'Una idea tras otra, sin pausa', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'textos', nombre: 'Textos largos', nuevas: '', muestra: 'Todo el teclado', tipo: 'textos', precision: 95, ppm: 35 },
    { id: 'correos', nombre: 'Correos completos', nuevas: '', muestra: 'Saludo, mensaje y despedida', tipo: 'textos', precision: 95, ppm: 35 },
    { id: 'cuentos', nombre: 'Cuentos breves', nuevas: '', muestra: 'Historias de un párrafo', tipo: 'textos', precision: 95, ppm: 36 },
    { id: 'noticias', nombre: 'Noticias', nuevas: '', muestra: 'Notas inventadas, con estilo de diario', tipo: 'textos', precision: 95, ppm: 37 },
    { id: 'clasicos', nombre: 'Clásicos', nuevas: '', muestra: 'Versos de grandes autores', tipo: 'textos', precision: 95, ppm: 38 },
    { id: 'ortografia', etapa: 'Frases complicadas', largo: [350, 440], nombre: 'Palabras que se confunden', nuevas: '', muestra: 'hay, ahí y ay; tubo y tuvo', tipo: 'frases', precision: 95, ppm: 38 },
    { id: 'trabalenguas', nombre: 'Trabalenguas y palabras difíciles', nuevas: '', muestra: 'Repeticiones y palabras largas', tipo: 'frases', precision: 95, ppm: 40 },
    { id: 'todo', nombre: 'Frases con todo', nuevas: '', muestra: 'Cifras, signos y nombres', tipo: 'frases', precision: 95, ppm: 45 },
    { id: 'exigentes', nombre: 'Textos exigentes', nuevas: '', muestra: 'Párrafos largos con citas y cifras', tipo: 'textos', precision: 96, ppm: 50 },
    { id: 'ritmo45', etapa: 'Velocidad', largo: [540, 600], nombre: 'Ritmo 45', nuevas: '', muestra: 'Textos fluidos', tipo: 'textos', precision: 96, ppm: 45 },
    { id: 'ritmo50', nombre: 'Ritmo 50', nuevas: '', muestra: 'Textos fluidos', tipo: 'textos', precision: 96, ppm: 50 },
    { id: 'ritmo55', nombre: 'Ritmo 55', nuevas: '', muestra: 'Textos fluidos', tipo: 'textos', precision: 96, ppm: 55 },
    { id: 'ritmo', nombre: 'Ritmo final', nuevas: '', muestra: 'Textos fluidos a toda velocidad', tipo: 'textos', precision: 96, ppm: 60 }
  ];

  // Los mismos temas de la versión básica, con textos más largos y metas más altas. Van antes del nivel `antes`.
  function agregarTemas(antes, version, sufijo, etapa, largo, precision, desde, hasta) {
    const temas = NIVELES.slice(NIVELES.findIndex(n => n.id === 'viajes'), NIVELES.findIndex(n => n.id === 'largas'));
    NIVELES.splice(NIVELES.findIndex(n => n.id === antes), 0, ...temas.map((n, k) => ({
      ...n, id: n.id + sufijo, nombre: `${n.nombre} (${version})`, etapa: k ? undefined : etapa, largo, precision,
      ppm: Math.round(desde + (hasta - desde) * k / (temas.length - 1))
    })));
  }
  agregarTemas('ortografia', 'intermedia', 2, 'Temas: versión intermedia', [290, 340], 95, 34, 40);
  agregarTemas('ritmo45', 'avanzada', 3, 'Temas: versión avanzada', [450, 480], 96, 42, 50);

  const PALABRAS = `
ala alas sal salsa falda faldas las sala salas laja lajas saña daña dañas asa asas kaka alada aladas fada
gala galas haga hagas gafas hada hadas halla hallas llaga llagas agalla hala
idea ideas sigue siglo ese esa hielo hija hijas leña señal señales seda hiel aldea aldeas dejas dejé fila filas
lija día silla sillas gallega gallina fiel iglesia elije deja dije dile sede sigla isla islas leal llega llegas
regla reglas risa ruedas rueda jugar lugar seguir ruido grulla figura jurar dulce luego fuera seguridad usar sur
aire aires sierra sierras guerra guerrera red redes duele suela suelas ladrillera uñas uña huella huellas ruge azar
tarde tarjeta letra letras tierra fruta frutas gusta yate ayer ayuda yegua leyes reyes tarea tareas ley rey
tigre tirar playa trae siete treinta este esta tela telas ritual utilidad trufa raya rayas galleta estrella estrellas
queso quieto quiero perro perros ropa papel puerta puertas pueblo papa pregunta poeta ropero poste web kiwi show
pato zapato parque equipo pequeño pequeña palo tropa trapo opera puro propia porque poder quitar requisito paquete
proyecto respeto sueño otoño dueño tiempo todo todos
noche mañana nombre montaña ventana vino vida viento barco bueno nube nubes mano manos mundo semana nieve invierno
verano banana nuevo nueva nunca blanco bien mesa luna animal minuto momento buena amable también vaina bandera nave
vivir beber mover andar viaje vuelo novena moneda madera hermano hermana verbo bravo tambor hombre abuela abuelo sombra
casa café cielo cine cocina ciudad calle campo color corazón cinco examen texto éxito taxi zorro zapatos plaza taza
azul azúcar cabeza lápiz cazuela brazo pieza conexión exacto extra próximo máximo cerca dulces circo cruz luz lanza
árbol fácil difícil camión canción avión jardín música número público sábado miércoles pájaro teléfono cámara rápido
sílaba lección página último única túnel útil balón ratón limón melón después aquí allí ahí así está más sofá mamá papá
pingüino cigüeña vergüenza bilingüe agüita lengüeta paragüería antigüedad desagüe
`.trim().split(/\s+/);

  const PERSONAS = `Ana Luis Marta Pedro Sofía Diego Elena Tomás Carla Bruno Irene Hugo Julia Nicolás Olga Pablo Rosa Víctor
Gabriela Francisca Walter Ximena Yolanda Zoe`.split(/\s+/);
  const LUGARES = `Quito Lima Santiago Bogotá Madrid Caracas Montevideo Asunción Valparaíso Chile Perú México Uruguay Ecuador
Bolivia Argentina Atacama Patagonia Europa África Asia Kenia Zaragoza Yucatán Washington Ñuble`.split(/\s+/);
  const CONECTORES = 'viaja a,visita,vive en,conoce,sueña con,escribe desde,vuelve a'.split(',');

  const SIGNOS = [
    '¿Vienes mañana?', '¡Qué buena idea!', '¿Dónde está el libro?', '¡Cuidado con el perro!', 'Trae esto: pan, queso y fruta.',
    'Llueve; mejor nos quedamos.', '¿Cuánto falta para llegar?', '¡Lo lograste!', 'Hay dos opciones: seguir o descansar.',
    '¿Quién llamó anoche?', '¡Feliz cumpleaños!', 'Era tarde; nadie contestó.', '¿Te gusta el café?', '¡Vamos al parque!',
    'Solo pido una cosa: silencio.', '¿Por qué no pruebas otra vez?'
  ];
  const NUMEROS = [
    'El tren sale a las 7:45 desde el andén 12.', 'Compré 3 libros por 24 pesos.', 'La casa tiene 6 ventanas y 2 puertas.',
    'En 1969 el ser humano pisó la Luna.', 'Mi vuelo es el 508, puerta 31.', 'Quedan 90 minutos de partido.',
    'Suma 18 y 27: el resultado es 45.', 'Un año tiene 365 días y 12 meses.', 'La receta lleva 250 gramos de harina.',
    'Vivimos en el piso 14, oficina 1406.', 'El récord anterior era de 87 puntos.', 'Hay 60 segundos en 1 minuto.'
  ];
  const COMBINACIONES = {
    que: 'queso quedar parque bosque porque ataque', ción: 'canción estación atención opción lección emoción',
    str: 'estrella nuestro registro maestro mostrar astro', rr: 'perro guerra tierra correo arriba barrio',
    ll: 'calle lluvia silla llegar pollo llave', nt: 'antes gente cuento puente viento tanto',
    mbr: 'hombre nombre hambre sombra cumbre miembro', gu: 'guitarra seguir juguete alguien hoguera guiso',
    bl: 'hablar pueblo blanco tabla doble amable', pr: 'siempre primero aprender precio pronto compra'
  };
  const MEZCLA = [
    'Tomás pagó $4.500; ¿y Zoe?', '¡Quedan 3 kiwis y 12 higos!', 'Ximena vive en el piso 7 (puerta B).',
    'El 60 % votó que sí; el 40 %, que no.', '¿Viajas a Quito el 15/08?', 'Ñuble: 18 grados y viento sur.',
    'Hugo gritó: "¡Gol!" a los 89 minutos.', 'Walter corrió 10 km en 52 minutos.', '¿Cuánto es 36 + 47? Son 83.',
    'La reunión es a las 9:30, ¡no faltes!', 'Compré jamón, queso y 6 huevos.', 'El pingüino pesa 23 kilos; ¡qué fuerte!',
    'Página 148: "El último viaje".', 'Víctor nació en Perú el 27/11/1990.', '¿Llegó el vuelo 504 de Bogotá?',
    'Hay un 25 % de descuento hasta el jueves.', 'Yolanda ahorró $90.000 en 6 meses.', 'Kenia ganó 2 a 1; ¡increíble!',
    'Mezcla 200 g de azúcar y 3 yemas.', 'El examen (de 45 minutos) empieza ya.', '¿Quién dejó 8 cajas en el jardín?',
    'Sofía leyó 5 libros; Bruno, ninguno.', 'Taxi 731: espera en la calle Oxígeno 26.', 'Año nuevo: ¡faltan 10, 9, 8, 7...!'
  ];

  const SIMBOLOS = [
    '5 + 4 = 9', '20 % de $300 = $60', '(12 + 8) / 4 = 5', 'Pan & Vino', 'Rojo/azul (talla 40)', '$1.500 + $2.500 = $4.000',
    '50 % + 25 % = 75 %', 'Lunes/martes (9 a 13)', 'Díaz & Soto (abogados)', '(7 + 3) / 2 = 5', 'Total = $890', 'Sala 6/B (piso 2)',
    '100 % algodón', '3/4 de taza', 'Km/h = velocidad', '$70 + 10 % = $77'
  ];
  const USADAS = `de la que el en y a los se del las un por con no una su para es al lo como más pero sus le ya o este sí porque esta
entre cuando muy sin sobre también me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante
ellos e esto antes algunos qué unos yo otro otras otra él tanto esa estos mucho quienes nada muchos cual poco ella estar estas
año años tiempo vida día casa mundo parte mismo gobierno trabajo hombre mujer forma lugar cosa bien ahora siempre`.split(/\s+/);
  // Cada letra va con la mano contraria a la anterior.
  const ALTERNADAS = `ala laja sigue leña fiel sigla isla sur duele suela ley ritual papel papa todo todos mañana viento blanco bien
buena vivir viaje pan pana dual dicha social lento papaya panal lana lapa laico siendo vigor suelen cual flan eje giro robo rock visual autor sien usual rubia mala lame torneo ancla riel tienen rizo sus tus rico duro ricos codo toro`.split(/\s+/);

  const elegir = (lista, azar) => lista[Math.floor(azar() * lista.length)];

  function sinRepetir(lista, cuantas, azar) {
    const salida = [];
    let bolsa = [];
    while (salida.length < cuantas) {
      if (!bolsa.length) bolsa = [...lista];
      salida.push(bolsa.splice(Math.floor(azar() * bolsa.length), 1)[0]);
    }
    return salida;
  }

  // Letras aprendidas hasta un nivel, incluido.
  function letrasHasta(i) {
    return new Set(NIVELES.slice(0, i + 1).filter(n => n.tipo !== 'nombres').map(n => n.nuevas).join(''));
  }

  function patron(nuevas, conocidas, azar) {
    const largo = 3 + Math.floor(azar() * 2);
    let s = '';
    while (s.length < largo) s += elegir(azar() < 0.7 ? nuevas : conocidas, azar);
    return s;
  }

  function palabrasDe(i) {
    const letras = letrasHasta(i);
    const nuevas = [...NIVELES[i].nuevas];
    const posibles = [...new Set(PALABRAS)].filter(p => [...p].every(c => letras.has(c)));
    return {
      conNuevas: posibles.filter(p => nuevas.some(c => p.includes(c))),
      resto: posibles.filter(p => !nuevas.some(c => p.includes(c)))
    };
  }

  // Caracteres por ejercicio: crecen parejo desde el primer nivel de la etapa hasta el último.
  function largoDe(i) {
    let a = i, b = i + 1;
    while (!NIVELES[a].etapa) a--;
    while (b < NIVELES.length && !NIVELES[b].etapa) b++;
    const [desde, hasta] = NIVELES[a].largo;
    return Math.round(desde + (hasta - desde) * (i - a) / (b - a - 1));
  }

  // Frases al azar que suman cerca de `largo`: la primera mezcla a menos de 12 %, o la mejor de 60.
  function juntar(lista, largo, azar) {
    let mejor, distancia = Infinity;
    for (let v = 0; v < 60 && distancia > largo * 0.12; v++) {
      let texto = '';
      for (const frase of sinRepetir(lista, lista.length, azar)) {
        const mas = texto ? texto + ' ' + frase : frase;
        if (Math.abs(mas.length - largo) >= Math.abs(texto.length - largo)) break;
        texto = mas;
      }
      if (Math.abs(texto.length - largo) < distancia) { mejor = texto; distancia = Math.abs(texto.length - largo); }
    }
    return mejor;
  }

  function generar(i, azar = Math.random) {
    const nivel = NIVELES[i];
    const nuevas = [...nivel.nuevas];
    if (nivel.tipo === 'patrones')
      return Array.from({ length: 22 }, () => patron(nuevas, nuevas, azar)).join(' ');
    if (nivel.tipo === 'nombres')
      return sinRepetir(PERSONAS, 5, azar).map((p, k) =>
        `${p} ${elegir(CONECTORES, azar)} ${elegir(LUGARES, azar)}` + (k % 2 ? '.' : ',')).join(' ').replace(/,$/, '.');
    if (nivel.tipo === 'signos') return sinRepetir(SIGNOS, 6, azar).join(' ');
    if (nivel.tipo === 'numeros') return sinRepetir(NUMEROS, 4, azar).join(' ');
    if (nivel.tipo === 'combinaciones')
      return sinRepetir(Object.entries(COMBINACIONES), 4, azar)
        .map(([c, palabras]) => [c, c, ...sinRepetir(palabras.split(' '), 4, azar)].join(' ')).join(' ');
    if (nivel.tipo === 'simbolos') return sinRepetir(SIMBOLOS, 7, azar).join('; ');
    if (nivel.tipo === 'lista')
      return sinRepetir({ alternadas: ALTERNADAS, usadas: USADAS, filas: palabrasDe(i).resto }[nivel.id], nivel.id === 'usadas' ? 28 : 22, azar).join(' ');
    if (nivel.tipo === 'mezcla') return sinRepetir(MEZCLA, 4, azar).join(' ');
    if (nivel.tipo === 'frases' || nivel.tipo === 'textos') {
      return juntar(Textos[nivel.id], largoDe(i), azar);
    }

    const { conNuevas, resto } = palabrasDe(i);
    const total = 22;
    const patrones = nivel.tipo === 'mixto' ? 8 : 0;
    const viejas = resto.length ? 5 : 0;
    const letras = nuevas.filter(c => c !== ',' && c !== '.');
    const conocidas = [...letrasHasta(i)].filter(c => c !== ',' && c !== '.');
    const palabras = [
      ...sinRepetir(conNuevas, total - patrones - viejas, azar),
      ...(viejas ? sinRepetir(resto, viejas, azar) : [])
    ];
    const mezcladas = sinRepetir(palabras, palabras.length, azar);
    const salida = [...Array.from({ length: patrones }, () => patron(letras, conocidas, azar)), ...mezcladas];
    if (nivel.id === 'cxz')
      return salida.map((p, k) => p + (k === salida.length - 1 || k % 6 === 5 ? '.' : k % 3 === 2 ? ',' : '')).join(' ');
    return salida.join(' ');
  }

  g.Niveles = { NIVELES, ALTERNADAS, generar, largoDe, palabrasDe };
})(globalThis);
