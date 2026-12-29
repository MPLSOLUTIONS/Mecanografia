// Niveles y generación de los ejercicios.
(function (g) {
  // Los id se guardan con los avances: no cambiarlos aunque se reordenen los niveles.
  // `etapa` va en el nivel que la empieza.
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
    { id: 'tildes', etapa: 'Todo el teclado', nombre: 'Tildes', nuevas: 'áéíóúü', tipo: 'palabras', precision: 92, ppm: 16 },
    { id: 'mayusculas', nombre: 'Mayúsculas', nuevas: 'ABC', muestra: 'Mayúsculas', tipo: 'nombres', precision: 92, ppm: 18 },
    { id: 'signos', nombre: 'Signos', nuevas: '¿?¡!:;', tipo: 'signos', precision: 93, ppm: 20 },
    { id: 'numeros', nombre: 'Números', nuevas: '0123456789', tipo: 'numeros', precision: 93, ppm: 20 },
    { id: 'combinaciones', nombre: 'Combinaciones frecuentes', nuevas: '', muestra: 'que ción str rr ll', tipo: 'combinaciones', precision: 93, ppm: 21 },
    { id: 'teclado', nombre: 'Todo el teclado', nuevas: '', muestra: 'Letras, números y signos juntos', tipo: 'mezcla', precision: 93, ppm: 22 },
    { id: 'dia', etapa: 'Frases típicas', nombre: 'Frases del día a día', nuevas: '', muestra: 'Frases cortas', tipo: 'frases', precision: 94, ppm: 24 },
    { id: 'trabajo', nombre: 'Mensajes de trabajo', nuevas: '', muestra: 'Correos de oficina', tipo: 'frases', precision: 94, ppm: 26 },
    { id: 'frases', nombre: 'Frases', nuevas: '', muestra: 'Todo el teclado', tipo: 'frases', precision: 94, ppm: 28 },
    { id: 'largas', etapa: 'Frases más largas', nombre: 'Frases largas', nuevas: '', muestra: 'Una idea tras otra, sin pausa', tipo: 'frases', precision: 94, ppm: 31 },
    { id: 'textos', nombre: 'Textos largos', nuevas: '', muestra: 'Todo el teclado', tipo: 'textos', precision: 95, ppm: 35 }
  ];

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
  const DIA = [
    'Nos vemos mañana a las ocho.',
    '¿Quieres que pase a buscarte?',
    'Voy saliendo de la casa ahora.',
    '¿Compraste el pan para la once?',
    'Llego en unos veinte minutos.',
    'Hoy hace más frío que ayer.',
    '¿Qué te gustaría cenar esta noche?',
    'Deja las llaves sobre la mesa.',
    'Mañana tengo hora con el dentista.',
    '¡Muchas gracias por tu ayuda!',
    '¿Me prestas tu paraguas un rato?',
    'Feliz cumpleaños, que lo pases muy bien.',
    'Se me quedó el teléfono en el auto.',
    '¿A qué hora cierra la farmacia?',
    'Avísame cuando llegues a tu casa.',
    'Hay que sacar la basura antes de las diez.',
    '¿Cómo te fue en la entrevista?',
    'El domingo almorzamos con mis papás.',
    'Perdona la demora, había mucho tráfico.',
    '¿Puedes bajar un poco la música?',
    'Me gustó mucho la película de anoche.',
    'Estoy buscando mis zapatos negros.',
    '¿Te acordaste de regar las plantas?',
    'El perro ya comió, no le des más.',
    'Apaga la luz cuando salgas, por favor.',
    '¡Qué bueno verte después de tanto tiempo!',
    'La lavadora termina en media hora.',
    '¿Vamos caminando o tomamos el metro?',
    'Falta leche, café y un poco de azúcar.',
    'Los niños salen del colegio a las cuatro.',
    'Te guardé un pedazo de torta en la cocina.',
    '¿Alguien sabe la clave del internet?',
    'Prefiero quedarme en casa este sábado.',
    'Abre la ventana, que hace mucho calor.',
    'Ya pagué la cuenta de la luz.',
    '¿Dónde dejaste el control de la tele?',
    'Dale un abrazo a tu mamá de mi parte.',
    'Me voy a dormir, estoy muy cansado.',
    '¡Apúrate, que perdemos el bus!',
    'Después te llamo y te cuento todo.'
  ];
  const TRABAJO = [
    'Quedo atento a tus comentarios.',
    'Adjunto el informe que me pediste ayer.',
    '¿Podemos mover la reunión al jueves?',
    'Muchas gracias por la pronta respuesta.',
    'Te confirmo la hora durante la mañana.',
    'Buenos días, espero que estés muy bien.',
    '¿Me envías la última versión del archivo?',
    'Recibido, lo reviso y te aviso hoy mismo.',
    'La reunión comienza a las tres en punto.',
    'Necesito tu aprobación para continuar.',
    'Quedamos en revisar el presupuesto el lunes.',
    '¿Quién se encarga de llamar al cliente?',
    'Te comparto la minuta de la reunión.',
    'El plazo de entrega vence este viernes.',
    'Disculpa la demora en responder tu correo.',
    'Agendé una llamada para mañana temprano.',
    '¿Tienes unos minutos para conversar?',
    'Falta la firma del gerente en la última página.',
    'Copio a Carla, que conoce bien el proyecto.',
    'Por favor, confirma la recepción de este mensaje.',
    'El sistema estará en mantención esta noche.',
    'Corregí los errores que marcaste en la tabla.',
    '¿Alcanzamos a terminar la propuesta esta semana?',
    'Estaré de vacaciones hasta el próximo martes.',
    'La factura se envió al área de contabilidad.',
    'Reservé la sala grande para la presentación.',
    'Avancemos con la primera opción, me parece bien.',
    '¿Nos juntamos cinco minutos antes para preparar todo?',
    'Dejé los documentos impresos en tu escritorio.',
    'El cliente aceptó la cotización sin cambios.',
    'Te llamo después del almuerzo para ver los detalles.',
    'Agradezco tu tiempo y tu buena disposición.',
    '¿Cuál es el siguiente paso de nuestra parte?',
    'Actualicé la planilla con los datos de marzo.',
    'Bienvenida al equipo, cuenta con nosotros.',
    'Queda pendiente definir quién hará la capacitación.',
    'Revisemos juntos el contrato antes de firmarlo.',
    'Hoy trabajo desde la casa, pero estoy conectado.',
    'Cualquier duda, me escribes o me llamas.',
    'Saludos cordiales y que tengas un buen fin de semana.'
  ];
  const LARGAS = [
    'Cuando terminó la reunión, guardamos los papeles, apagamos las luces y bajamos a tomar un café.',
    'Si mañana no llueve, iremos a la playa temprano, llevaremos fruta y volveremos antes de que anochezca.',
    'Mi abuelo, que nunca tuvo prisa, regaba el jardín cada tarde y le hablaba a los rosales en voz baja.',
    'Aunque el camino era largo y el sol pegaba fuerte, nadie quiso detenerse hasta llegar a la cumbre.',
    'Abrió la puerta con cuidado, dejó los zapatos en la entrada y subió la escalera sin hacer ruido.',
    'La feria se instala los sábados en la plaza, y desde muy temprano se oyen las voces de los vendedores.',
    'Para preparar una buena sopa hacen falta verduras frescas, un poco de sal y bastante más paciencia.',
    'Cada vez que suena esa canción, recuerdo el verano en que aprendimos a nadar en el lago del sur.',
    'El profesor explicó el problema dos veces, borró la pizarra y nos pidió resolverlo de otra manera.',
    'No sabíamos si reír o llorar, porque la torta se había caído justo cuando entraban los invitados.',
    'Al fondo del pasillo había una ventana pequeña, y por ella entraba la única luz de toda la casa.',
    'Después de tres días de viaje, el barco entró al puerto con las velas rotas y la tripulación contenta.',
    'Quien quiera aprender un idioma debe escuchar mucho, hablar sin miedo y equivocarse todas las veces necesarias.',
    'La ciudad despierta despacio: primero pasan los buses, luego abren los quioscos y al final llega la gente.',
    'Guardé las semillas en un frasco de vidrio, anoté la fecha en la tapa y esperé con ganas la primavera.',
    'Mientras unos armaban la carpa, otros buscaban leña seca para encender el fuego antes de que bajara la noche.',
    'Es cierto que la casa es antigua y que le falta pintura, pero tiene un patio enorme y mucha luz natural.',
    'Los vecinos se organizaron, limpiaron el terreno abandonado y plantaron una huerta que hoy alimenta a varias familias.',
    'Me gusta caminar sin rumbo por los barrios viejos, mirar los balcones y adivinar quién vive detrás de cada puerta.',
    'El médico le recomendó dormir más, comer con calma y salir a caminar al menos media hora todos los días.',
    'Cuando por fin encontró el libro que buscaba, la tienda ya estaba por cerrar y no le alcanzaba el dinero.',
    'Primero revisa que todo esté enchufado, después reinicia el equipo y, si sigue igual, llama al servicio técnico.',
    'La orquesta afinó los instrumentos, el público guardó silencio y el director levantó lentamente la mano derecha.',
    'En la mesa había pan, aceitunas y queso, pero todos esperaban el pescado que mi tía preparaba en el horno.',
    'Nunca pensó que aquella carta, escrita a toda prisa en una estación, le cambiaría la vida para siempre.',
    'El gato dormía sobre el teclado, así que tuve que esperar un buen rato antes de seguir con mi trabajo.',
    'Hay días en que las palabras salen solas, y otros en que cada frase cuesta más que subir un cerro.',
    'Si dejas la bicicleta afuera, cúbrela bien, porque de noche cae mucha humedad y se oxida la cadena.',
    'El tren avanzaba entre campos amarillos, y los pasajeros miraban por la ventana sin decir una sola palabra.',
    'Compramos los boletos con meses de anticipación, pero igual tuvimos que hacer una fila de casi dos horas.',
    'Antes de responder un mensaje difícil, conviene respirar hondo, leerlo otra vez y dejar pasar unos minutos.',
    'La nieve cubrió los techos durante la noche, y por la mañana el pueblo entero parecía dibujado con tiza.',
    'Mi madre guarda los botones en una lata de galletas, igual que lo hacía su madre y también su abuela.',
    'Los científicos observaron las aves durante años, anotaron cada vuelo y descubrieron una ruta desconocida.',
    'Llegamos tan tarde que la cocina ya estaba cerrada, pero el dueño nos preparó unos huevos con tomate.',
    'Cualquiera puede empezar algo nuevo; lo difícil es seguir cuando pasa la novedad y aparece el cansancio.',
    'El museo abre de martes a domingo, la entrada es gratuita y las visitas guiadas comienzan a mediodía.',
    'Se sentó junto a la ventana, pidió un té con limón y sacó del bolso un cuaderno lleno de dibujos.',
    'Con las primeras lluvias aparecen los hongos en el bosque, y la gente del pueblo sale a buscarlos con canastos.',
    'Aquel invierno fue tan frío que el agua de la fuente se congeló y los niños patinaban camino a la escuela.'
  ];
  const FRASES = [
    'El viento del sur trajo olor a lluvia y a tierra mojada.',
    'Guardó la carta en un cajón y nunca volvió a leerla.',
    'Los domingos, el barrio entero huele a pan recién hecho.',
    'Si llegas temprano, podemos ver juntos el amanecer.',
    'La montaña parece más cerca cuando el aire está limpio.',
    'Aprendió a cocinar mirando a su padre en silencio.',
    'El reloj de la estación siempre marca cinco minutos menos.',
    '¿Quién dejó encendida la luz del pasillo toda la noche?',
    'Un paso corto cada día también te lleva lejos.',
    'Las hojas secas crujían bajo los pies de los niños.',
    'El café se enfrió mientras hablaban de otros tiempos.',
    'No hace falta gritar para decir algo importante.',
    'Encontramos una caja de fotos en el fondo del armario.',
    'El río baja con fuerza cuando se derrite la nieve.',
    'A veces, la mejor respuesta es una buena pregunta.',
    'Mi hermana toca el violín en la orquesta del colegio.',
    'La luna iluminaba el camino como una lámpara antigua.',
    'Perdimos el último tren y volvimos caminando a casa.',
    'El jardinero conoce el nombre de cada árbol del parque.',
    '¡Qué silencio tan grande hay después de la nevada!',
    'Todos los viajes empiezan con una maleta a medio cerrar.',
    'El pescador remendaba sus redes sentado frente al puerto.',
    'Dibujó un mapa con las calles que recordaba de su infancia.',
    'La paciencia es una llave que abre muchas puertas.',
    'Desde el faro se ve la curva completa de la bahía.',
    'El examen fue difícil, pero nadie se fue antes de tiempo.',
    'La práctica diaria vale más que una tarde entera de esfuerzo.', 'Mantén las muñecas rectas y los hombros relajados.',
    'El mar estaba tranquilo y las gaviotas dormían sobre las rocas.', 'Mi abuela guarda las recetas en una caja de zapatos.',
    'Escribe despacio al principio; la velocidad llega sola.', '¿Has visto cómo cambia la luz al final del día?',
    'El panadero abre la tienda antes de que salga el sol.', 'Un buen libro puede acompañarte toda la vida.',
    'Mira la pantalla y confía en la memoria de tus dedos.', 'Quien viaja sin prisa descubre caminos que no salen en el mapa.',
    'La lluvia golpeaba el techo mientras preparábamos el té.', 'Nadie recuerda quién plantó el viejo nogal de la plaza.',
    'Cada error te muestra qué tecla necesita más atención.', 'El gato saltó la muralla y desapareció entre los jazmines.'
  ];
  // Por nivel: sus frases y cuántas lleva cada ejercicio.
  const POR_NIVEL = { dia: [DIA, 4], trabajo: [TRABAJO, 4], frases: [FRASES, 3], largas: [LARGAS, 2] };
  const TEXTOS = [
    'La panadería de la esquina abre cuando todavía es de noche. El dueño enciende el horno, amasa sin apuro y deja la radio a bajo volumen. A las siete, la primera clienta ya espera en la puerta con su bolsa de tela y las monedas justas.',
    'Dicen que el faro sigue funcionando aunque nadie vive en la isla. Cada noche la luz gira sobre el agua oscura y los pescadores la saludan con la mano, como si alguien pudiera verlos desde arriba.',
    'Para cuidar una planta no basta con regarla. Hay que mirar las hojas, tocar la tierra y moverla hacia la luz cuando llega el invierno. Con el tiempo uno aprende a notar lo que necesita antes de que empiece a marchitarse.',
    'El mercado estaba lleno de colores y de voces. Había montones de naranjas, canastos con hierbas y una señora que vendía flores envueltas en papel de diario. Compramos poco, pero nos quedamos toda la mañana conversando.',
    'Mi primer computador hacía tanto ruido que despertaba a toda la casa. Yo escribía cuentos hasta tarde, con una manta encima para tapar la luz, y al día siguiente llegaba a clases con los ojos rojos y una historia nueva.',
    'Las ballenas pasan frente a la costa todos los años. Los vecinos suben al cerro con binoculares y termos de té, y cuando aparece la primera cola sobre el agua, incluso los más serios aplauden como niños.',
    'Caminar es una forma tranquila de pensar. Los problemas que parecen enormes frente a una pantalla se vuelven más pequeños después de unas cuadras, y muchas veces la solución aparece justo al doblar una esquina.',
    'El taller de mi tío olía a madera y a barniz. Sobre la mesa había lápices gastados, reglas de metal y sillas a medio terminar. Él decía que cada mueble enseña algo, sobre todo los que salen torcidos.',
    'Aquella tarde la luz se cortó en todo el barrio. Los vecinos sacaron sillas a la calle, alguien trajo una guitarra y otro repartió sandía. Cuando volvió la electricidad, varias personas pidieron que la apagaran de nuevo.',
    'En el desierto el silencio tiene peso. De día el calor borra el horizonte, y de noche el cielo se llena de tantas estrellas que cuesta reconocer las figuras de siempre. Por eso los astrónomos eligieron ese lugar para mirar más lejos.',
    'En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.',
    'El valle despertó cubierto de niebla. Desde la ventana apenas se veían los álamos del camino, y el ruido del río parecía venir de todas partes. Esperamos una hora, con el café en la mano, hasta que el sol abrió un claro entre los cerros.',
    'Aprender a escribir sin mirar el teclado se parece a tocar un instrumento. Al comienzo cada movimiento exige atención, pero con los días los dedos encuentran su lugar y la mente queda libre para pensar en las palabras.',
    'La biblioteca del pueblo tenía un solo salón y una estufa a leña. En invierno los niños llegaban temprano para sentarse cerca del fuego, y don Ernesto, el bibliotecario, leía en voz alta historias de barcos, desiertos y ciudades lejanas.',
    'Cuando el tren se detuvo, nadie bajó. Afuera solo había un andén vacío, un reloj parado a las cinco y un perro que miraba las ventanas una por una, como si buscara a alguien que había prometido volver.'
  ];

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
    if (nivel.tipo === 'mezcla') return sinRepetir(MEZCLA, 4, azar).join(' ');
    if (nivel.tipo === 'frases') return sinRepetir(...POR_NIVEL[nivel.id], azar).join(' ');
    if (nivel.tipo === 'textos') return elegir(TEXTOS, azar);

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

  g.Niveles = { NIVELES, generar, palabrasDe };
})(globalThis);
