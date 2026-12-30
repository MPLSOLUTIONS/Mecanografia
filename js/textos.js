// Frases y textos de cada nivel, uno por línea. Cuántos lleva cada ejercicio depende de `largo`, en niveles.js.
(function (g) {
  const lista = s => s.trim().split('\n');
  g.Textos = {
    dia: lista(`
Nos vemos mañana a las ocho.
¿Quieres que pase a buscarte?
Voy saliendo de la casa ahora.
¿Compraste el pan para la once?
Llego en unos veinte minutos.
Hoy hace más frío que ayer.
¿Qué te gustaría cenar esta noche?
Deja las llaves sobre la mesa.
Mañana tengo hora con el dentista.
¡Muchas gracias por tu ayuda!
¿Me prestas tu paraguas un rato?
Feliz cumpleaños, que lo pases muy bien.
Se me quedó el teléfono en el auto.
¿A qué hora cierra la farmacia?
Avísame cuando llegues a tu casa.
Hay que sacar la basura antes de las diez.
¿Cómo te fue en la entrevista?
El domingo almorzamos con mis papás.
Perdona la demora, había mucho tráfico.
¿Puedes bajar un poco la música?
Me gustó mucho la película de anoche.
Estoy buscando mis zapatos negros.
¿Te acordaste de regar las plantas?
El perro ya comió, no le des más.
Apaga la luz cuando salgas, por favor.
¡Qué bueno verte después de tanto tiempo!
La lavadora termina en media hora.
¿Vamos caminando o tomamos el metro?
Falta leche, café y un poco de azúcar.
Los niños salen del colegio a las cuatro.
Te guardé un pedazo de torta en la cocina.
¿Alguien sabe la clave del internet?
Prefiero quedarme en casa este sábado.
Abre la ventana, que hace mucho calor.
Ya pagué la cuenta de la luz.
¿Dónde dejaste el control de la tele?
Dale un abrazo a tu mamá de mi parte.
Me voy a dormir, estoy muy cansado.
¡Apúrate, que perdemos el bus!
Después te llamo y te cuento todo.
`),
    preguntas: lista(`
¿Cómo te llamas? Me llamo Rosario.
¿Qué hora es? Son casi las nueve.
¿Dónde vives ahora? Cerca del parque.
¿Tienes hambre? Un poco, la verdad.
¿Quién toca la puerta? Es el cartero.
¿Cuándo vuelves? El próximo jueves.
¿Te gustó el libro? Sí, muchísimo.
¿Hace frío afuera? Lleva una chaqueta.
¿Cuánto cuesta esta? Está en oferta.
¿Por qué te ríes? Me acordé de algo.
¿Vas en bus? No, prefiero caminar.
¿Quieres té o café? Té, por favor.
¿Falta mucho? Quedan dos cuadras.
¿De quién es este gato? De mi vecina.
¿Sabes nadar? Aprendí hace poco.
¿Cuál prefieres? La camisa azul.
¿Hay alguien en casa? Creo que no.
¿Qué soñaste anoche? No me acuerdo.
¿Puedo pasar? Claro, adelante.
¿Terminaste la tarea? Me falta una página.
¿Dónde guardaste el mapa? En la mochila.
¿Vienes solo? No, viene mi hermano.
¿Cómo estuvo el viaje? Largo, pero bonito.
¿Me ayudas con esto? Por supuesto.
`),
    trabajo: lista(`
Quedo atento a tus comentarios.
Adjunto el informe que me pediste ayer.
¿Podemos mover la reunión al jueves?
Muchas gracias por la pronta respuesta.
Te confirmo la hora durante la mañana.
Buenos días, espero que estés muy bien.
¿Me envías la última versión del archivo?
Recibido, lo reviso y te aviso hoy mismo.
La reunión comienza a las tres en punto.
Necesito tu aprobación para continuar.
Quedamos en revisar el presupuesto el lunes.
¿Quién se encarga de llamar al cliente?
Te comparto la minuta de la reunión.
El plazo de entrega vence este viernes.
Disculpa la demora en responder tu correo.
Agendé una llamada para mañana temprano.
¿Tienes unos minutos para conversar?
Falta la firma del gerente en la última página.
Copio a Carla, que conoce bien el proyecto.
Por favor, confirma la recepción de este mensaje.
El sistema estará en mantención esta noche.
Corregí los errores que marcaste en la tabla.
¿Alcanzamos a terminar la propuesta esta semana?
Estaré de vacaciones hasta el próximo martes.
La factura se envió al área de contabilidad.
Reservé la sala grande para la presentación.
Avancemos con la primera opción, me parece bien.
¿Nos juntamos cinco minutos antes para preparar todo?
Dejé los documentos impresos en tu escritorio.
El cliente aceptó la cotización sin cambios.
Te llamo después del almuerzo para ver los detalles.
Agradezco tu tiempo y tu buena disposición.
¿Cuál es el siguiente paso de nuestra parte?
Actualicé la planilla con los datos de marzo.
Bienvenida al equipo, cuenta con nosotros.
Queda pendiente definir quién hará la capacitación.
Revisemos juntos el contrato antes de firmarlo.
Hoy trabajo desde la casa, pero estoy conectado.
Cualquier duda, me escribes o me llamas.
Saludos cordiales y que tengas un buen fin de semana.
`),
    refranes: lista(`
Más vale pájaro en mano que cien volando.
A quien madruga, Dios lo ayuda.
No dejes para mañana lo que puedes hacer hoy.
Ojos que no ven, corazón que no siente.
Camarón que se duerme se lo lleva la corriente.
En casa de herrero, cuchillo de palo.
Más sabe el diablo por viejo que por diablo.
Quien mucho abarca, poco aprieta.
Cuando el río suena, es porque piedras trae.
Dime con quién andas y te diré quién eres.
Perro que ladra no muerde.
A caballo regalado no se le miran los dientes.
Al mal tiempo, buena cara.
Más vale tarde que nunca.
El que busca, encuentra.
No todo lo que brilla es oro.
De tal palo, tal astilla.
Barriga llena, corazón contento.
Más vale prevenir que curar.
Cría cuervos y te sacarán los ojos.
El que ríe último, ríe mejor.
En boca cerrada no entran moscas.
Del dicho al hecho hay mucho trecho.
A falta de pan, buenas son tortas.
`),
    frases: lista(`
El viento del sur trajo olor a lluvia y a tierra mojada.
Guardó la carta en un cajón y nunca volvió a leerla.
Los domingos, el barrio entero huele a pan recién hecho.
Si llegas temprano, podemos ver juntos el amanecer.
La montaña parece más cerca cuando el aire está limpio.
Aprendió a cocinar mirando a su padre en silencio.
El reloj de la estación siempre marca cinco minutos menos.
¿Quién dejó encendida la luz del pasillo toda la noche?
Un paso corto cada día también te lleva lejos.
Las hojas secas crujían bajo los pies de los niños.
El café se enfrió mientras hablaban de otros tiempos.
No hace falta gritar para decir algo importante.
Encontramos una caja de fotos en el fondo del armario.
El río baja con fuerza cuando se derrite la nieve.
A veces, la mejor respuesta es una buena pregunta.
Mi hermana toca el violín en la orquesta del colegio.
La luna iluminaba el camino como una lámpara antigua.
Perdimos el último tren y volvimos caminando a casa.
El jardinero conoce el nombre de cada árbol del parque.
¡Qué silencio tan grande hay después de la nevada!
Todos los viajes empiezan con una maleta a medio cerrar.
El pescador remendaba sus redes sentado frente al puerto.
Dibujó un mapa con las calles que recordaba de su infancia.
La paciencia es una llave que abre muchas puertas.
Desde el faro se ve la curva completa de la bahía.
El examen fue difícil, pero nadie se fue antes de tiempo.
La práctica diaria vale más que una tarde entera de esfuerzo.
Mantén las muñecas rectas y los hombros relajados.
El mar estaba tranquilo y las gaviotas dormían sobre las rocas.
Mi abuela guarda las recetas en una caja de zapatos.
Escribe despacio al principio; la velocidad llega sola.
¿Has visto cómo cambia la luz al final del día?
El panadero abre la tienda antes de que salga el sol.
Un buen libro puede acompañarte toda la vida.
Mira la pantalla y confía en la memoria de tus dedos.
Quien viaja sin prisa descubre caminos que no salen en el mapa.
La lluvia golpeaba el techo mientras preparábamos el té.
Nadie recuerda quién plantó el viejo nogal de la plaza.
Cada error te muestra qué tecla necesita más atención.
El gato saltó la muralla y desapareció entre los jazmines.
`),
    dialogos: lista(`
Ana gritó: "¡Espérame en la esquina!".
"No tengo prisa", respondió el abuelo.
"¿Y las llaves?", preguntó Luis, preocupado.
El guardia dijo: "Está cerrado, vuelva mañana".
"¡Lo encontré!", exclamó la niña.
"Pasa, está abierto", se oyó desde adentro.
Marta susurró: "No hagas ruido, que duermen".
"¿Seguro que es por aquí?", insistió Diego.
"¡Qué sorpresa!", dijo ella al abrir la caja.
El doctor explicó: "Con reposo se le pasará".
"Yo no fui", murmuró el más pequeño.
"¿Otra vez tarde?", reclamó la profesora.
"Tranquilo, hay tiempo", contestó Julia.
El chofer avisó: "¡Última parada!".
"¿Me guardas un secreto?", preguntó Hugo.
"Depende", le respondió su hermana.
"¡Cuidado con el escalón!", advirtió Pedro.
La vecina comentó: "Parece que va a llover".
"Te lo dije", repitió Elena, sonriendo.
"Entonces, ¿quedamos a las siete?", escribió él.
`),
    viajes: lista(`
¿Me puede indicar cómo llegar a la estación de trenes?
Hicimos la maleta en diez minutos y salimos corriendo.
El vuelo se retrasó dos horas por culpa de la neblina.
Desde el hotel se ve el mar y se escucha la música del puerto.
Conviene llevar una copia del pasaporte en otra mochila.
Probamos un plato distinto en cada ciudad que visitamos.
La carretera bordea el lago y termina en un pueblo de madera.
Cambiamos dinero en el aeropuerto porque no había otra opción.
Viajar con poco equipaje te deja las manos libres.
El guía conocía cada piedra del sendero y todas sus historias.
Dormimos en una cabaña sin electricidad, bajo miles de estrellas.
¿A qué hora sale el último bus hacia la costa?
Compramos el mapa de papel y resultó más útil que el teléfono.
En la frontera nos pidieron abrir todas las mochilas.
La mejor foto del viaje la tomó un desconocido.
Volvimos cansados, quemados por el sol y con ganas de regresar.
`),
    cocina: lista(`
Pica la cebolla bien fina y dórala a fuego lento.
Agrega el caldo de a poco y revuelve sin parar.
Deja reposar la masa una hora, tapada con un paño húmedo.
El secreto del pan está en la paciencia y en un horno caliente.
Prueba la salsa antes de ponerle más sal.
Bate las claras hasta que queden firmes y brillantes.
Un buen tomate solo necesita aceite de oliva y orégano.
Cocina los fideos un minuto menos de lo que dice el paquete.
Mi abuela medía la harina a ojo y nunca se equivocaba.
Exprime dos limones y mezcla el jugo con azúcar y agua fría.
La cazuela lleva zapallo, choclo, papas y carne.
Retira la olla del fuego cuando empiece a hervir la leche.
¿Prefieres el queque de naranja o el de zanahoria con nueces?
Lava bien las hojas verdes y sécalas antes de aliñarlas.
El arroz queda graneado si no lo revuelves mientras se cocina.
Guarda las sobras en un frasco y cómelas al día siguiente.
`),
    deportes: lista(`
El arquero voló hacia su izquierda y sacó la pelota del ángulo.
Entrenar tres veces por semana es mejor que hacerlo todo el domingo.
La nadadora tocó la pared medio segundo antes que su rival.
El partido se fue a penales y nadie quería patear el último.
Antes de correr, calienta los tobillos y las rodillas.
El equipo ganó de visita después de cinco derrotas seguidas.
La ciclista atacó en la subida y nadie pudo seguirla.
¡Gol! El estadio entero saltó al mismo tiempo.
En el tenis, un punto puede cambiar todo el partido.
El maratón mide poco más de cuarenta y dos kilómetros.
El entrenador pidió tiempo y dibujó la jugada en la pizarra.
Perder también enseña, sobre todo si revisas tus errores.
La escaladora buscó un apoyo con la punta del pie y siguió subiendo.
Un equipo de básquetbol juega con cinco personas en la cancha.
El árbitro miró la repetición y anuló la jugada.
Terminó última, pero cruzó la meta con los brazos en alto.
`),
    naturaleza: lista(`
El colibrí puede volar hacia atrás y quedarse quieto en el aire.
Las raíces de los árboles sujetan la tierra cuando llueve mucho.
Un pulpo tiene tres corazones y la sangre azul.
Las abejas avisan con una danza dónde encontraron flores.
El zorro cruzó el camino, nos miró y desapareció entre las matas.
La araucaria crece despacio y puede vivir más de mil años.
Después del incendio, el bosque tardó décadas en recuperarse.
Las ballenas azules son los animales más grandes del planeta.
El cóndor aprovecha el aire caliente para subir sin aletear.
En otoño, muchos árboles sueltan las hojas para ahorrar agua.
Los murciélagos se orientan en la oscuridad con el eco de su voz.
El musgo crece donde hay sombra y humedad.
Un gato duerme más de la mitad del día.
Las tortugas marinas vuelven a la playa donde nacieron.
El puma caza de noche y evita a las personas.
Cada copo de nieve se forma alrededor de una partícula de polvo.
`),
    ciencia: lista(`
La luz del Sol tarda unos ocho minutos en llegar a la Tierra.
El agua hierve a menor temperatura en lo alto de una montaña.
Júpiter es el planeta más grande del sistema solar.
Una hipótesis sirve cuando se puede poner a prueba.
La Luna siempre nos muestra la misma cara.
El corazón de un adulto late unas cien mil veces al día.
El sonido viaja más rápido en el agua que en el aire.
Marie Curie ganó dos premios Nobel, uno de física y otro de química.
Los imanes atraen el hierro, pero no la madera ni el plástico.
Los fósiles cuentan cómo era la vida hace millones de años.
En Marte hay un volcán más alto que cualquier montaña terrestre.
El hielo flota porque es menos denso que el agua líquida.
Las vacunas enseñan al cuerpo a reconocer una enfermedad.
Un año luz mide distancia, no tiempo.
Las plantas usan la luz para fabricar su propio alimento.
Los telescopios del desierto de Atacama observan galaxias lejanas.
`),
    historia: lista(`
Los egipcios escribían sobre papiro, hecho con una planta del Nilo.
La imprenta de Gutenberg cambió la forma de compartir ideas.
Los incas construyeron caminos que cruzaban toda la cordillera.
En 1969, dos astronautas caminaron por primera vez sobre la Luna.
Roma levantó acueductos que todavía siguen en pie.
Gabriela Mistral recibió el Premio Nobel de Literatura en 1945.
El Muro de Berlín cayó en noviembre de 1989.
Los mayas registraban el tiempo con calendarios muy precisos.
La máquina de escribir abrió las puertas de la oficina a miles de mujeres.
La Ruta de la Seda unió mercados de Asia y Europa durante siglos.
En Pompeya, la ceniza conservó casas, panes y pinturas.
Magallanes cruzó en 1520 el estrecho que hoy lleva su nombre.
Los vikingos navegaban en barcos largos y livianos.
El canal de Panamá abrió en 1914 y acortó el viaje entre dos océanos.
Antes del correo electrónico, una carta podía tardar meses en llegar.
Los primeros Juegos Olímpicos modernos se celebraron en Atenas.
`),
    geografia: lista(`
Chile limita al norte con Perú y al este con Bolivia y Argentina.
El Amazonas cruza la selva más extensa del mundo.
La capital de Australia es Canberra, no Sídney.
El desierto de Atacama es uno de los lugares más secos del planeta.
El Aconcagua es la montaña más alta de América.
Islandia tiene volcanes, glaciares y muy pocos árboles.
El lago Titicaca está a más de 3.800 metros de altura.
Uruguay y Argentina comparten las aguas del Río de la Plata.
Ecuador debe su nombre a la línea que divide el planeta en dos.
En Noruega, el sol de verano casi no se esconde en el norte.
Rapa Nui está a más de tres mil kilómetros de la costa chilena.
México, Guatemala y Belice comparten la península de Yucatán.
El Nilo atraviesa el desierto y desemboca en el Mediterráneo.
Japón está formado por miles de islas.
Bolivia y Paraguay son los únicos países de Sudamérica sin costa.
Punta Arenas mira al estrecho de Magallanes y a sus vientos.
`),
    tecnologia: lista(`
Guarda una copia de tus archivos en otro lugar.
La batería dura más si bajas el brillo de la pantalla.
Usa una clave distinta para cada cuenta importante.
El programa se cerró solo y perdí media hora de trabajo.
Reinicia el equipo antes de llamar al soporte técnico.
Los atajos de teclado ahorran muchos minutos al día.
No abras enlaces de mensajes que no esperabas.
Actualicé el sistema y ahora el sonido funciona bien.
Un robot armó la pieza y otro la guardó en la caja.
La red se cae cada vez que alguien enciende el microondas.
El primer correo electrónico se envió en 1971.
Borré las fotos repetidas y liberé mucho espacio.
La cámara reconoce la cara, salvo cuando uso lentes oscuros.
¿Probaste apagarlo y encenderlo de nuevo?
Un buen diseño se nota porque nadie necesita instrucciones.
La impresora tiene papel, tinta y ninguna intención de funcionar.
`),
    salud: lista(`
Dormir bien mejora la memoria y el ánimo.
Levántate de la silla cada hora y estira la espalda.
Tomar agua durante el día ayuda a concentrarse.
Respira profundo, cuenta hasta cuatro y suelta el aire despacio.
Mira a lo lejos de vez en cuando para descansar los ojos.
Comer con calma también es parte de comer bien.
Una caminata corta después de almorzar despeja la cabeza.
Apoya los pies en el suelo y relaja los hombros al escribir.
Hablar con un amigo puede aliviar un día difícil.
Lávate las manos antes de preparar la comida.
El protector solar también hace falta en los días nublados.
Las muñecas rectas evitan molestias cuando pasas horas tecleando.
Deja el teléfono lejos de la cama y dormirás mejor.
Reír un buen rato relaja todo el cuerpo.
Subir por la escalera es un ejercicio gratis.
Si el dolor no pasa, pide hora con un especialista.
`),
    arte: lista(`
La guitarra estaba desafinada, pero la canción sonó preciosa.
Violeta Parra bordaba arpilleras además de escribir canciones.
La película termina justo cuando empieza a llover.
Frida Kahlo pintó muchos retratos de sí misma.
El público pidió otra canción y la banda volvió al escenario.
Un piano tiene ochenta y ocho teclas, blancas y negras.
El actor olvidó su texto y nadie se dio cuenta.
Pintaron un mural enorme en la pared del colegio.
La orquesta ensaya los martes en el teatro municipal.
El cine mudo contaba historias sin decir una palabra.
Picasso pintó el Guernica en 1937.
La bailarina repitió el salto hasta que le salió perfecto.
Escuché ese disco tantas veces que lo sé de memoria.
El escultor vio un caballo donde los demás veían una piedra.
La mejor parte del concierto fue el silencio del final.
Cada fotografía guarda un segundo que no vuelve.
`),
    dinero: lista(`
Anota tus gastos durante un mes y verás dónde se va el dinero.
¿Me puede hacer un descuento si pago en efectivo?
Compara los precios antes de comprar algo caro.
La tienda aceptó el cambio porque guardé la boleta.
Ahorrar un poco cada mes es más fácil que ahorrar mucho una vez.
El arriendo sube en marzo, según el contrato.
Dividimos la cuenta en partes iguales y dejamos propina.
La oferta parecía buena hasta que leí la letra chica.
Vendió la bicicleta y con eso pagó el curso.
Haz una lista antes de ir al supermercado y respétala.
El presupuesto alcanza justo para pintar dos piezas.
Abrieron una cuenta en común para pagar las vacaciones.
El negocio empezó en una cocina y hoy tiene tres locales.
Lo barato sale caro cuando hay que comprarlo dos veces.
¿Cuántas cuotas sin interés ofrece esta tarjeta?
Un préstamo se entiende mejor cuando sumas todo lo que pagarás.
`),
    familia: lista(`
Mi papá prepara el desayuno los domingos.
La tía Carmen siempre llega con un queque recién hecho.
Los primos se quedaron a dormir y nadie durmió.
Hay que ordenar la pieza antes de salir a jugar.
Mi hermana menor ya camina sola por toda la casa.
Colgamos la ropa en el patio aprovechando el sol.
La abuela cuenta las mismas historias y todos la escuchamos.
Cambiamos los muebles de lugar y ahora entra más luz.
¿A quién le toca lavar los platos hoy?
El bebé se ríe cada vez que el perro estornuda.
Nos sentamos a la mesa sin teléfonos y conversamos largo rato.
Mi mamá aprendió a tejer mirando a su madrina.
La gotera del baño sonó toda la noche.
Guardamos las cartas antiguas en una caja de zapatos.
El sillón viejo es el favorito de toda la familia.
Cuando se corta la luz, jugamos a las cartas con velas.
`),
    estudios: lista(`
Repasa tus apuntes el mismo día y recordarás mucho más.
La profesora dejó una pregunta sin responder en la pizarra.
El examen tiene cuatro partes y dura dos horas.
Estudiar un poco cada día funciona mejor que hacerlo de noche.
Me senté adelante para escuchar mejor la clase.
¿Entendiste el ejercicio o lo vemos juntos?
La biblioteca está llena la semana antes de las pruebas.
Subraya solo lo importante y escribe un resumen corto.
El grupo se dividió el trabajo y se juntó el sábado.
Aprendí más explicando la materia que leyéndola.
Entregó el ensayo cinco minutos antes del plazo.
Haz una pausa breve después de media hora de lectura.
La nota subió porque corregí los errores del borrador.
Los lápices de colores ayudan a separar las ideas.
Ganó una beca y se fue a estudiar a otra ciudad.
Una buena pregunta vale tanto como una buena respuesta.
`),
    transporte: lista(`
El metro va lleno a las ocho de la mañana.
La ciclovía cruza el parque y llega hasta el centro.
Se cortó el semáforo y un carabinero ordenó el tránsito.
Bájate en la próxima parada y camina dos cuadras.
El taxista conocía un atajo para evitar el taco.
Hay un paso de cebra frente al colegio.
La micro pasó de largo porque venía repleta.
Usa el casco aunque el viaje sea corto.
Cerraron la avenida por la maratón del domingo.
El ascensor del edificio lleva una semana detenido.
Cargué la tarjeta y corrí para alcanzar el tren.
La plaza tiene bancas nuevas y árboles jóvenes.
¿Este bus llega hasta el hospital?
Estacionar en el centro cuesta más que el almuerzo.
El puente une los dos lados de la ciudad.
De noche, las calles vacías parecen más anchas.
`),
    ambiente: lista(`
Separar la basura en casa toma solo un minuto.
Una botella de vidrio se puede reciclar muchas veces.
Cierra la llave mientras te lavas los dientes.
Los humedales limpian el agua y protegen a las aves.
Llevamos bolsas de tela a la feria todas las semanas.
El compost convierte restos de comida en tierra fértil.
Plantaron árboles nativos en la ladera del cerro.
La energía del sol calienta el agua de la ducha.
Apagar las luces que no usas ahorra dinero y energía.
Los voluntarios sacaron cien kilos de basura de la playa.
Reparar un aparato es mejor que comprar otro nuevo.
El viento mueve las turbinas que iluminan el pueblo.
Un río limpio vuelve a tener peces y ranas.
Las abejas necesitan jardines con flores todo el año.
Compartir el auto reduce el ruido y el humo.
Cuidar el agua es tarea de todos, no solo del verano.
`),
    negocios: lista(`
La primera clienta llegó antes de abrir la tienda.
Un buen servicio trae más ventas que un gran letrero.
Calcula tus costos antes de fijar el precio.
Empezaron vendiendo galletas a los vecinos del edificio.
El socio puso el capital y ella puso la idea.
Responde los reclamos con calma y ofrece una solución.
El inventario no coincide con lo que hay en la bodega.
Abrimos un segundo local cerca de la universidad.
La reunión con el banco salió mejor de lo esperado.
Escucha a tus clientes antes de cambiar el producto.
El proveedor prometió entregar el pedido el martes.
Una marca se construye cumpliendo lo que promete.
Las ventas suben en diciembre y bajan en febrero.
Contrataron a dos personas para atender en la caja.
Fracasó con su primer negocio y aprendió mucho del error.
¿Aceptan pagos con tarjeta o solo transferencia?
`),
    juegos: lista(`
Me quedé sin vidas justo antes del jefe final.
Armamos un rompecabezas de mil piezas en tres noches.
¿Jugamos otra partida o guardamos el tablero?
El ajedrez enseña a pensar varias jugadas adelante.
Guarda la partida antes de entrar al castillo.
Mi prima colecciona estampillas de todos los continentes.
La consola se calentó después de cinco horas de juego.
Aprendió a tejer mirando videos y ya hizo dos bufandas.
El dado cayó debajo del sillón y mostró un seis.
Encontré un mapa secreto detrás de la cascada.
Los domingos salimos a volantear al cerro.
Pintar figuras pequeñas exige buen pulso y mucha luz.
El equipo azul defendió la torre hasta el último segundo.
Sacó la carta que necesitaba y ganó la ronda.
Escapamos de la sala con dos minutos de sobra.
Un buen pasatiempo te hace olvidar la hora.
`),
    mitos: lista(`
Dicen que el Caleuche navega de noche con las luces encendidas.
Ícaro voló demasiado cerca del sol y se derritió la cera.
La Llorona recorre el río buscando a sus hijos.
El Minotauro vivía en el centro de un laberinto.
Pandora abrió la caja y solo quedó adentro la esperanza.
El Trauco se esconde en los bosques de Chiloé.
Ulises se amarró al mástil para escuchar a las sirenas.
Según la leyenda, El Dorado era una ciudad cubierta de oro.
El dragón guardaba el tesoro bajo siete llaves de hierro.
La Pincoya baila frente al mar y anuncia buena pesca.
Thor golpeaba las nubes con su martillo y nacían los truenos.
Al convertirse en piedra, el gigante formó la montaña.
Medusa tenía serpientes en lugar de cabello.
La abuela asegura que vio un duende junto al pozo.
El ave fénix renace de sus propias cenizas.
Rómulo y Remo fueron criados por una loba.
`),
    tramites: lista(`
Saca un número y espera a que te llamen.
La cédula vence este año y hay que renovarla.
Lee el contrato completo antes de firmarlo.
Falta un timbre en la segunda hoja del formulario.
La oficina atiende hasta las dos de la tarde.
Presentó el reclamo por escrito y guardó una copia.
El juez escuchó a las dos partes antes de decidir.
¿Qué documentos necesito para inscribir el auto?
Todas las personas son iguales ante la ley.
El notario revisó las firmas una por una.
Pide hora por internet y evita la fila.
El certificado llega al correo en pocos minutos.
Un testigo confirmó la versión de la vecina.
La multa baja si la pagas dentro del plazo.
El arrendatario avisó con un mes de anticipación.
Guarda los comprobantes durante varios años.
`),
    chile: lista(`
En septiembre se elevan volantines en todos los cerros.
La once se toma con pan, palta y té bien caliente.
La cueca se baila con pañuelo y mucha energía.
En Valparaíso, los ascensores suben los cerros desde 1883.
El pastel de choclo se sirve en una fuente de greda.
Los palafitos de Castro se levantan sobre el agua.
Un completo lleva tomate, palta y mayonesa.
La Tirana reúne a miles de bailarines cada julio.
Neruda juntaba caracolas y mascarones en Isla Negra.
En el sur llueve tanto que nadie sale sin parka.
La empanada de pino lleva huevo, aceituna y pasas.
Pomaire es famoso por sus artesanos de la greda.
El copihue es la flor nacional y crece en los bosques del sur.
La vendimia llena de fiesta los valles en otoño.
En Chiloé, el curanto se cocina con piedras calientes.
Las Torres del Paine cambian de color al amanecer.
`),
    largas: lista(`
Cuando terminó la reunión, guardamos los papeles, apagamos las luces y bajamos a tomar un café.
Si mañana no llueve, iremos a la playa temprano, llevaremos fruta y volveremos antes de que anochezca.
Mi abuelo, que nunca tuvo prisa, regaba el jardín cada tarde y le hablaba a los rosales en voz baja.
Aunque el camino era largo y el sol pegaba fuerte, nadie quiso detenerse hasta llegar a la cumbre.
Abrió la puerta con cuidado, dejó los zapatos en la entrada y subió la escalera sin hacer ruido.
La feria se instala los sábados en la plaza, y desde muy temprano se oyen las voces de los vendedores.
Para preparar una buena sopa hacen falta verduras frescas, un poco de sal y bastante más paciencia.
Cada vez que suena esa canción, recuerdo el verano en que aprendimos a nadar en el lago del sur.
El profesor explicó el problema dos veces, borró la pizarra y nos pidió resolverlo de otra manera.
No sabíamos si reír o llorar, porque la torta se había caído justo cuando entraban los invitados.
Al fondo del pasillo había una ventana pequeña, y por ella entraba la única luz de toda la casa.
Después de tres días de viaje, el barco entró al puerto con las velas rotas y la tripulación contenta.
Quien quiera aprender un idioma debe escuchar mucho, hablar sin miedo y equivocarse todas las veces necesarias.
La ciudad despierta despacio: primero pasan los buses, luego abren los quioscos y al final llega la gente.
Guardé las semillas en un frasco de vidrio, anoté la fecha en la tapa y esperé con ganas la primavera.
Mientras unos armaban la carpa, otros buscaban leña seca para encender el fuego antes de que bajara la noche.
Es cierto que la casa es antigua y que le falta pintura, pero tiene un patio enorme y mucha luz natural.
Los vecinos se organizaron, limpiaron el terreno abandonado y plantaron una huerta que hoy alimenta a varias familias.
Me gusta caminar sin rumbo por los barrios viejos, mirar los balcones y adivinar quién vive detrás de cada puerta.
El médico le recomendó dormir más, comer con calma y salir a caminar al menos media hora todos los días.
Cuando por fin encontró el libro que buscaba, la tienda ya estaba por cerrar y no le alcanzaba el dinero.
Primero revisa que todo esté enchufado, después reinicia el equipo y, si sigue igual, llama al servicio técnico.
La orquesta afinó los instrumentos, el público guardó silencio y el director levantó lentamente la mano derecha.
En la mesa había pan, aceitunas y queso, pero todos esperaban el pescado que mi tía preparaba en el horno.
Nunca pensó que aquella carta, escrita a toda prisa en una estación, le cambiaría la vida para siempre.
El gato dormía sobre el teclado, así que tuve que esperar un buen rato antes de seguir con mi trabajo.
Hay días en que las palabras salen solas, y otros en que cada frase cuesta más que subir un cerro.
Si dejas la bicicleta afuera, cúbrela bien, porque de noche cae mucha humedad y se oxida la cadena.
El tren avanzaba entre campos amarillos, y los pasajeros miraban por la ventana sin decir una sola palabra.
Compramos los boletos con meses de anticipación, pero igual tuvimos que hacer una fila de casi dos horas.
Antes de responder un mensaje difícil, conviene respirar hondo, leerlo otra vez y dejar pasar unos minutos.
La nieve cubrió los techos durante la noche, y por la mañana el pueblo entero parecía dibujado con tiza.
Mi madre guarda los botones en una lata de galletas, igual que lo hacía su madre y también su abuela.
Los científicos observaron las aves durante años, anotaron cada vuelo y descubrieron una ruta desconocida.
Llegamos tan tarde que la cocina ya estaba cerrada, pero el dueño nos preparó unos huevos con tomate.
Cualquiera puede empezar algo nuevo; lo difícil es seguir cuando pasa la novedad y aparece el cansancio.
El museo abre de martes a domingo, la entrada es gratuita y las visitas guiadas comienzan a mediodía.
Se sentó junto a la ventana, pidió un té con limón y sacó del bolso un cuaderno lleno de dibujos.
Con las primeras lluvias aparecen los hongos en el bosque, y la gente del pueblo sale a buscarlos con canastos.
Aquel invierno fue tan frío que el agua de la fuente se congeló y los niños patinaban camino a la escuela.
`),
    textos: lista(`
La panadería de la esquina abre cuando todavía es de noche. El dueño enciende el horno, amasa sin apuro y deja la radio a bajo volumen. A las siete, la primera clienta ya espera en la puerta con su bolsa de tela y las monedas justas.
Dicen que el faro sigue funcionando aunque nadie vive en la isla. Cada noche la luz gira sobre el agua oscura y los pescadores la saludan con la mano, como si alguien pudiera verlos desde arriba. Nunca faltó una respuesta desde el mar.
Para cuidar una planta no basta con regarla. Hay que mirar las hojas, tocar la tierra y moverla hacia la luz cuando llega el invierno. Con el tiempo uno aprende a notar lo que necesita antes de que empiece a marchitarse.
El mercado estaba lleno de colores y de voces. Había montones de naranjas, canastos con hierbas y una señora que vendía flores envueltas en papel de diario. Compramos poco, pero nos quedamos toda la mañana conversando.
Mi primer computador hacía tanto ruido que despertaba a toda la casa. Yo escribía cuentos hasta tarde, con una manta encima para tapar la luz, y al día siguiente llegaba a clases con los ojos rojos y una historia nueva.
Las ballenas pasan frente a la costa todos los años. Los vecinos suben al cerro con binoculares y termos de té, y cuando aparece la primera cola sobre el agua, incluso los más serios aplauden como niños. No todos tienen dueño.
Caminar es una forma tranquila de pensar. Los problemas que parecen enormes frente a una pantalla se vuelven más pequeños después de unas cuadras, y muchas veces la solución aparece justo al doblar una esquina.
El taller de mi tío olía a madera y a barniz. Sobre la mesa había lápices gastados, reglas de metal y sillas a medio terminar. Él decía que cada mueble enseña algo, sobre todo los que salen torcidos. Por eso camino sin apuro.
Aquella tarde la luz se cortó en todo el barrio. Los vecinos sacaron sillas a la calle, alguien trajo una guitarra y otro repartió sandía. Cuando volvió la electricidad, varias personas pidieron que la apagaran de nuevo.
En el desierto el silencio tiene peso. De día el calor borra el horizonte, y de noche el cielo se llena de tantas estrellas que cuesta reconocer las figuras de siempre. Por eso los astrónomos eligieron ese lugar para mirar más lejos.
En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor. Una olla de algo más vaca que carnero, salpicón las más noches.
El valle despertó cubierto de niebla. Desde la ventana apenas se veían los álamos del camino, y el ruido del río parecía venir de todas partes. Esperamos una hora, con el café en la mano, hasta que el sol abrió un claro entre los cerros.
Aprender a escribir sin mirar el teclado se parece a tocar un instrumento. Al comienzo cada movimiento exige atención, pero con los días los dedos encuentran su lugar y la mente queda libre para pensar en las palabras.
La biblioteca del pueblo tenía un solo salón y una estufa a leña. En invierno los niños llegaban temprano para sentarse cerca del fuego, y don Ernesto, el bibliotecario, leía en voz alta historias de barcos, desiertos y ciudades lejanas.
Cuando el tren se detuvo, nadie bajó. Afuera solo había un andén vacío, un reloj parado a las cinco y un perro que miraba las ventanas una por una, como si buscara a alguien que había prometido volver. Nadie se movió de su asiento.
`),
    correos: lista(`
Hola, Marcela: gracias por enviar la propuesta. La revisé con el equipo y nos parece muy completa. Solo tenemos una duda sobre los plazos de la segunda etapa. ¿Podemos conversarlo mañana por la tarde? Saludos, Andrés.
Estimado señor Rojas: le escribo para confirmar su visita del miércoles a las diez de la mañana. Al llegar, pregunte por mí en la recepción. Si necesita estacionamiento, avíseme con un día de anticipación. Atentamente, Paula Díaz.
Hola a todos: el viernes cerraremos la oficina a las dos de la tarde por trabajos en el edificio. Les pido guardar sus archivos, apagar los equipos y dejar despejados los escritorios. El lunes volvemos al horario normal. Gracias por su ayuda.
Buenas tardes: compré una lámpara en su tienda y llegó con la pantalla rota. Adjunto dos fotos y la boleta. Me gustaría cambiarla por una igual o recibir la devolución del dinero. Quedo a la espera de su respuesta. Muchas gracias.
Querida Julia: llegamos bien y la casa es tal como la describiste. Los niños ya encontraron el columpio y no quieren entrar ni a comer. Te dejamos las llaves con el vecino, como acordamos. Un abrazo grande y mil gracias.
Estimado equipo: terminamos el proyecto dos semanas antes de lo previsto. Sé que hubo días largos y cambios de último minuto, y por eso valoro todavía más el resultado. El jueves celebraremos con un almuerzo. ¡Felicitaciones!
`),
    cuentos: lista(`
El relojero del pueblo arreglaba relojes ajenos, pero nunca sabía qué hora era. Un día le regalaron uno que caminaba hacia atrás. Lo colgó en la vitrina y, desde entonces, la gente entraba solo para sentirse un poco más joven.
La niña plantó una moneda en el patio y la regó durante una semana. No creció ningún árbol, pero su abuelo, que la miraba desde la ventana, enterró cada noche una moneda nueva. Los dos guardaron el secreto toda la vida. Ninguno de los dos volvió a hablar de dinero.
El último dragón vivía escondido en una panadería. De noche encendía los hornos y de día dormía entre los sacos de harina. Nadie sospechaba nada, aunque todos decían que ese pan tenía un sabor antiguo. Ella anotó la receta por si un día se marchaba.
Cuando el capitán abrió la botella, encontró un mensaje escrito con su propia letra: "No vuelvas todavía". Miró el horizonte, guardó el papel en el bolsillo y ordenó cambiar el rumbo sin dar explicaciones. La tripulación nunca supo por qué sonreía.
En la biblioteca había un libro que nadie lograba terminar, porque cada noche le crecía una página. La bibliotecaria lo descubrió un martes de lluvia. No dijo nada: tomó un lápiz y empezó a escribir ella también. Esa noche, el libro creció el doble.
Todos los días, a la misma hora, un perro subía solo al bus y bajaba en la playa. Un pasajero curioso decidió seguirlo. Lo encontró sentado frente al mar, junto a otros doce perros, esperando la puesta de sol. Desde entonces, el bus lleva un pasajero más.
`),
    noticias: lista(`
Vecinos de un barrio del puerto convirtieron un terreno abandonado en una plaza con juegos, árboles y una pequeña cancha. El trabajo tomó cuatro meses y participaron más de sesenta familias. La inauguración será este domingo a mediodía.
Un grupo de estudiantes diseñó una bicicleta que carga teléfonos mientras se pedalea. El invento obtuvo el primer lugar en la feria de ciencias del colegio y ahora buscan apoyo para fabricar veinte unidades más. Cada equipo costó menos que un par de zapatillas.
La biblioteca municipal abrirá también los sábados durante el invierno. Según su directora, la idea es ofrecer un espacio con calefacción, lectura y talleres gratuitos. Las inscripciones comienzan la próxima semana. Habrá cupos para niños y adultos mayores.
Las lluvias del fin de semana llenaron el embalse por primera vez en ocho años. Los agricultores de la zona recibieron la noticia con alivio, aunque recordaron que todavía es necesario cuidar el agua en los meses de verano. La medida se revisará en marzo.
Una panadera de setenta y ocho años ganó el concurso regional con una receta que aprendió de su madre. El jurado destacó la textura de la masa y el aroma a anís. Ella prometió seguir horneando mientras tenga harina. La receta se podrá probar en su local.
El tren que une la costa con la capital volverá a funcionar después de una década. El recorrido tendrá nueve paradas y tardará cerca de dos horas. Las primeras pruebas, sin pasajeros, se harán durante la noche. Los pasajes se venderán desde marzo por internet.
`),
    clasicos: lista(`
Volverán las oscuras golondrinas en tu balcón sus nidos a colgar, y otra vez con el ala a sus cristales jugando llamarán. Gustavo Adolfo Bécquer.
Cultivo una rosa blanca, en julio como en enero, para el amigo sincero que me da su mano franca. José Martí.
¿Qué es la vida? Un frenesí. ¿Qué es la vida? Una ilusión, una sombra, una ficción, y el mayor bien es pequeño; que toda la vida es sueño, y los sueños, sueños son. Pedro Calderón de la Barca.
Juventud, divino tesoro, ¡ya te vas para no volver! Cuando quiero llorar, no lloro... y a veces lloro sin querer. Rubén Darío.
Con diez cañones por banda, viento en popa, a toda vela, no corta el mar, sino vuela un velero bergantín. José de Espronceda.
Nuestras vidas son los ríos que van a dar en la mar, que es el morir; allí van los señoríos derechos a se acabar y consumir. Jorge Manrique.
¿Qué es poesía?, dices mientras clavas en mi pupila tu pupila azul. ¿Qué es poesía? ¿Y tú me lo preguntas? Poesía... eres tú. Gustavo Adolfo Bécquer.
`),
    ortografia: lista(`
Ahí hay un niño que dice "¡ay!" cada vez que tropieza.
Voy a ver si puedo haber terminado antes de las seis.
Haz la cama y has de saber que después haremos el resto.
Vaya, el ciervo saltó la valla y se comió una baya.
Tuvo que cambiar el tubo que estaba roto.
Echo de menos lo que hemos hecho juntos.
Si no vienes, no importa, sino que avises a tiempo.
¿Por qué te fuiste? Porque nadie me explicó el porqué.
El botones votó en blanco y botó el papel a la basura.
Cocer la carne y coser la camisa son tareas distintas.
Aún no llega nadie, aun cuando avisé con tiempo.
Halla la llave en la repisa cuando haya luz.
A ver si el revisor lo revela antes de que se rebele la tropa.
Abría la puerta cada mañana, pero hoy habría preferido dormir.
Él dice que el té es para ti, y que te sirvas más, mas no todo.
La exhibición exhaustiva exigió una excelente excavadora.
El bello paisaje erizó el vello de sus brazos.
Casó al príncipe el mismo que cazó al jabalí.
`),
    trabalenguas: lista(`
Tres tristes tigres tragaban trigo en un trigal.
Pablito clavó un clavito; ¿qué clavito clavó Pablito?
El cielo está enladrillado; ¿quién lo desenladrillará?
Pepe Pecas pica papas con un pico; con un pico pica papas Pepe Pecas.
Erre con erre, cigarro; erre con erre, barril.
Rápido corren los carros cargados de azúcar del ferrocarril.
Cuando cuentes cuentos, cuenta cuántos cuentos cuentas.
Poquito a poquito, Paquito empaca poquitas copitas en pocos paquetes.
El otorrinolaringólogo recomendó electroencefalogramas sin contraindicaciones.
La jurisprudencia constitucional exige argumentaciones irreprochables.
Desafortunadamente, la impermeabilización resultó insuficiente.
El paralelepípedo y el dodecaedro desconcertaron a los arquitectos.
Compadre, cómpreme un coco; compadre, no compro coco.
Si Pancha plancha con cuatro planchas, ¿con cuántas planchas plancha Pancha?
El desoxirribonucleico es un ácido imprescindible para la vida.
Los extraterrestres extraviados examinaron exóticas exhibiciones.
Me han dicho un dicho que dicen que he dicho yo.
Qué triste estás, Tristán, con tan tétrica trama teatral.
`),
    todo: lista(`
La boleta 3087 (12/05) suma $48.990, con 19 % de IVA.
¿Confirmas 6 entradas, fila 14, para el sábado 23 a las 20:30?
El vuelo 1742 sale a las 6:55; preséntate antes de las 4:30.
"¡Bajaron un 35 %!", gritó Ximena al ver los 7 precios.
Llama al 22 480 9136 (anexo 57) y pregunta por Íñigo Muñoz.
Entre 1998 y 2024, el valle perdió 1.260 hectáreas; ¿por qué?
Receta: 250 g de harina, 3 huevos, 1/2 taza de leche y 8 g de sal.
Camila & Hugo: 9 años, 4 mudanzas y ¡17 plantas!
Total = $12.500 + $7.890 - $1.390; o sea, $19.000.
Av. O'Higgins 1475, depto. 803-B, Ñuñoa (timbre 26).
Resultado final: Wanderers 3, Unión 2; ¡gol a los 94 minutos!
El informe (páginas 18-46) dice: "Creció un 7,3 % en 2025".
¿Sabías que 8 x 7 = 56 y que 56 / 4 = 14?
Reunión: martes 09/06, 15:45, sala 2; llevar 10 copias.
Zoe midió 1,68 m en marzo y 1,71 m en diciembre: ¡3 cm más!
Pedido 60-215: 4 kg de yuca, 2 kg de kiwi y 1 caja de jengibre.
`),
    exigentes: lista(`
El 18 de septiembre de 1997, a las 7:40 de la mañana, Ximena Echeverría abrió la imprenta con una sola máquina, 2 empleados y $350.000 en el bolsillo. "Si duramos un año, celebramos", dijo. Hoy trabajan allí 46 personas, se imprimen 12.800 ejemplares por semana y el 63 % de los pedidos viene de otras regiones. ¿Su explicación? "Nunca prometimos una fecha que no pudiéramos cumplir; ni siquiera en diciembre, cuando nadie duerme".
Informe de excavación (sector B, nivel 4): se hallaron 27 fragmentos de cerámica, 3 puntas de flecha y una vasija casi completa, de 31 cm de alto. La profesora Quiñones calcula una antigüedad de entre 1.200 y 1.500 años; su colega, el doctor Iñaki Zubizarreta, prefiere esperar los análisis del laboratorio. "Una hipótesis sin pruebas es solo una opinión con sombrero", advirtió. El próximo equipo llegará el 14/03, si el clima lo permite.
¿Cuánto cuesta cruzar el país en bicicleta? Joaquín Yáñez hizo la cuenta: 87 días, 4.270 kilómetros, 11 pinchazos y $1.845.600 en comida, repuestos y alojamiento. Gastó un 22 % menos de lo previsto, porque en 19 pueblos alguien le ofreció techo gratis. "Llevaba mapa, GPS y dos libretas", cuenta, "pero lo más útil fue saludar primero". Su récord fue de 138 kilómetros en un día; su peor jornada, de apenas 9, contra el viento.
Acta de la reunión del jueves 26: asistieron 14 de los 18 socios. Se aprobó, por 11 votos contra 3, pintar la fachada (presupuesto: $2.480.000) y se rechazó instalar un quiosco junto al jardín. Washington Fernández preguntó: "¿Y la filtración del subterráneo?". La administradora explicó que el gásfiter vendrá el lunes, entre las 8:30 y las 11:00. La próxima sesión será el 24 de julio, a las 19:15, en la sala 5 del primer piso.
La sinfonía dura 67 minutos, exige 92 músicos y tiene un pasaje, en la página 143, que asusta hasta a los más expertos. Kiyoko Watanabe lo ensayó 5 horas diarias durante 3 semanas; aun así, la víspera del estreno llamó a su maestro. "¿Y si me equivoco?", preguntó. "Entonces, hazlo con convicción", respondió él. El 9 de octubre, ante 2.300 personas, tocó el pasaje sin un solo error... y falló una nota facilísima en la página siguiente.
`),
    ritmo: lista(`
Hay un momento en que los dedos dejan de buscar las teclas y empiezan a seguir las ideas. No llega de golpe ni avisa. Un día escribes una frase completa sin pensar en las manos, y luego otra, y otra más. La pantalla se llena de palabras y tú solo escuchas el ritmo suave de las teclas, parejo como la lluvia sobre un techo de madera.
La casa de mi infancia tenía una puerta verde y una escalera que sonaba distinto en cada paso. Mi hermano y yo sabíamos dónde pisar para bajar sin ruido cuando todos dormían. Cada noche llegábamos a la cocina, abríamos el tarro de las galletas y comíamos en silencio, muertos de risa, seguros de que nadie lo sabía.
Salimos temprano, con el aire frío en la cara y el camino vacío por delante. Durante un rato nadie habló. El sol fue subiendo detrás de los cerros y todo cambió de color, primero gris, luego rosado y al final amarillo. Cuando paramos a tomar café, sentimos que el viaje ya había valido la pena.
Escribir rápido no consiste en apurarse, sino en no detenerse. Quien corre entre una letra y otra se cansa y se equivoca. Quien mantiene un paso tranquilo llega antes y con menos errores. Por eso conviene mirar siempre una palabra más adelante y dejar que las manos terminen solas la palabra anterior.
El mercado cierra tarde los viernes y la calle se llena de gente que camina sin apuro. Unos buscan fruta, otros conversan en las esquinas y los niños corren entre los puestos. Al final del día queda un olor a pan y a flores, y los vendedores guardan todo mientras cantan alguna canción antigua.
Me gusta trabajar cuando la ciudad todavía duerme. A esa hora no suena el teléfono, nadie toca la puerta y las ideas se ordenan mejor. Preparo un té, abro la ventana y escribo lo primero que aparece. Casi siempre lo borro después, pero de ese borrador sale lo que de verdad quería decir.
La lluvia empezó cuando todos salían del cine y nadie llevaba paraguas. Algunos corrieron hasta la esquina, otros se quedaron bajo el techo de la entrada. Al rato estaban conversando entre desconocidos, como si esa espera fuera la mejor parte de la noche.
Mi abuelo decía que el tiempo pasa distinto en el campo. Allá las horas se miden por la sombra de los árboles y por el sonido de los animales. Cuando lo visitaba en verano, dejaba el reloj en un cajón y no volvía a mirarlo hasta el día de la partida.
Hay libros que uno lee de una sola vez y otros que acompañan durante meses. Los primeros se parecen a un viaje corto. Los segundos terminan siendo parte de la casa: siempre están cerca, abiertos en alguna página, esperando que uno tenga un momento libre.
El barco salió antes del amanecer y el puerto quedó atrás en pocos minutos. El agua estaba tan quieta que parecía de vidrio. Nadie hablaba. Solo se oía el motor y, de vez en cuando, el grito de una gaviota que nos seguía desde la costa.
Aprendí a cocinar por necesidad y seguí haciéndolo por gusto. Al principio quemaba el arroz y olvidaba la sal. Ahora invito a mis amigos, pongo música y dejo que la olla haga su trabajo mientras conversamos de cualquier cosa en torno a la mesa.
Cada mañana cruzo el mismo parque y casi nunca veo lo mismo. Un día hay hojas nuevas, otro día aparece un perro que no conocía. Camino despacio, saludo a la señora de los diarios y llego al trabajo con la cabeza despejada y ganas de empezar.
`)
  };
  for (const id of ['ritmo45', 'ritmo50', 'ritmo55']) g.Textos[id] = g.Textos.ritmo;
})(globalThis);
