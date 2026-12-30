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
    viajes2: lista(`
Reservamos una pieza con vista al mar, pero al llegar nos dieron una que miraba al estacionamiento.
Antes de salir del país conviene revisar la fecha del pasaporte, porque algunos destinos piden seis meses de vigencia.
El vuelo se atrasó cuatro horas y terminamos conociendo a todas las familias que esperaban en la puerta 22.
Si llevas solo equipaje de mano, ahorras tiempo al llegar y no dependes de la cinta de las maletas.
En los pueblos pequeños, el mejor dato para comer rara vez está en la guía: hay que preguntarle a un vecino.
Perdimos el último bus de la tarde, así que caminamos nueve kilómetros por la costa hasta el hostal.
La guía nos contó que el puente se construyó en tres años y que nadie creía que resistiría la primera crecida.
Viajar en temporada baja tiene dos ventajas claras: pagas menos y no haces fila para entrar a los museos.
Anoté en una libreta cada lugar que visitamos, y hoy esas páginas valen más que todas las fotos.
El conductor del taxi nos recomendó una playa escondida, sin quioscos ni quitasoles, a media hora del centro.
Cuando cruzas varios husos horarios, exponerte a la luz del día ayuda a que el cuerpo se adapte antes.
Dejamos las mochilas en la estación y recorrimos el barrio antiguo con las manos libres y sin mapa.
¿Prefieres un itinerario con cada hora planificada o llegar a una ciudad nueva sin saber qué harás?
Mi hermana guarda una moneda de cada país que visita; ya tiene treinta y una, y todas tienen su historia.
El tren cruzaba la montaña tan despacio que alcanzábamos a leer los nombres de todas las estaciones.
Compramos el seguro de viaje casi por obligación, y fue lo que nos salvó cuando Pablo se torció el tobillo.
`),
    cocina2: lista(`
Para que el arroz quede suelto, sofríelo un par de minutos antes de agregar el agua hirviendo.
La masa necesita reposar al menos una hora, tapada con un paño húmedo y lejos de las corrientes de aire.
Si la salsa quedó demasiado ácida, una pizca de azúcar o un trozo de zanahoria pueden equilibrarla.
Mi abuela nunca medía los ingredientes: probaba, fruncía el ceño y agregaba otro poco de comino.
Deja descansar la carne unos minutos antes de cortarla; así los jugos se reparten y no quedan en la tabla.
El secreto de una buena sopa de cebolla es la paciencia: hay que dorarla a fuego bajo casi una hora.
Precalienta el horno a 180 grados, enmantequilla el molde y espolvorea un poco de harina en el fondo.
Un cuchillo bien afilado es más seguro que uno sin filo, porque corta sin que tengas que hacer fuerza.
Las legumbres se remojan desde la noche anterior, en abundante agua fría, y se enjuagan antes de cocerlas.
Quise preparar un suflé para impresionar a mis suegros, pero se desinfló apenas abrí la puerta del horno.
Guarda las hierbas frescas en un vaso con agua, como si fueran flores, y te durarán varios días más.
¿Sabías que el pan duro sirve para hacer budín, tostadas, relleno y hasta para espesar una sopa?
Bate las claras hasta que formen picos firmes y mézclalas con la crema usando movimientos envolventes.
Probamos la receta tres veces: la primera quedó salada, la segunda se quemó y la tercera fue un éxito.
El agua de la cocción de los fideos tiene almidón y ayuda a que la salsa se pegue mejor a la pasta.
Los domingos cocinamos para toda la semana, etiquetamos cada envase con la fecha y congelamos la mitad.
`),
    deportes2: lista(`
El equipo perdía por dos goles al descanso, pero salió al segundo tiempo con otra actitud y ganó.
Antes de correr conviene calentar unos diez minutos, sobre todo en invierno, cuando los músculos están fríos.
La entrenadora repitió la jugada en la pizarra hasta que las siete jugadoras supieron dónde moverse.
Una maratón mide poco más de cuarenta y dos kilómetros, y muchos dicen que recién empieza en el treinta.
El árbitro revisó la jugada en la pantalla y, después de dos minutos eternos, anuló el gol del empate.
Aprendí a nadar a los cuarenta años, y hoy cruzo la piscina sin detenerme ni una sola vez.
En el tenis no existe el empate: aunque el partido dure cinco horas, alguien tiene que ganar el último punto.
La ciclista pinchó una rueda a tres kilómetros de la meta y terminó la carrera con la bicicleta al hombro.
Descansar también es entrenar: durante el sueño, el cuerpo repara los músculos que usaste en el día.
Mi hijo prefiere el ajedrez, y asegura que una partida larga lo deja más cansado que un partido de fútbol.
Los hinchas cantaron bajo la lluvia los noventa minutos, aunque el resultado estaba decidido desde temprano.
¿Quién hubiera dicho que el arquero suplente atajaría tres penales en su primera final?
Subimos el cerro en dos horas y media, con pausas cortas para tomar agua y mirar cómo se achicaba la ciudad.
Para mejorar el saque no basta la fuerza: importan el giro del cuerpo, la altura de la pelota y el ritmo.
El club del barrio cumple ochenta años y todavía entrena en la misma cancha de tierra donde empezó.
La escaladora revisó dos veces el nudo, respiró hondo y buscó con la punta del pie el primer apoyo.
`),
    familia2: lista(`
En la casa de mis abuelos nadie se levantaba de la mesa sin haber contado algo bueno de su día.
Repartimos las tareas con un sorteo, y siempre le toca lavar los platos a quien propuso la idea.
Mi hermana mayor me enseñó a andar en bicicleta y también a no llorar cuando me caía, aunque doliera.
Cada diciembre buscamos la caja de los adornos y discutimos si el árbol va junto a la ventana o al sillón.
El bebé durmió seis horas seguidas por primera vez, y sus papás despertaron asustados por el silencio.
Hicimos espacio en el pasillo para un estante, y ahora los libros ya no duermen debajo de las camas.
Mi tío cuenta la misma anécdota en todos los cumpleaños, pero cada año el pescado es más grande.
La gata eligió la silla más nueva de la casa y desde entonces nadie más ha podido sentarse en ella.
¿Quién dejó la llave del patio en el refrigerador, justo detrás del frasco de mermelada?
Pintamos la pieza de los niños un sábado completo y terminamos con más pintura en el pelo que en la pared.
Los domingos llamamos por video a los primos que viven lejos, y todos hablan al mismo tiempo.
Papá guarda tornillos de todos los tamaños en frascos de vidrio, por si algún día hacen falta.
Cuando nos cambiamos de casa, lo más difícil no fue mover los muebles, sino despedirnos de los vecinos.
Mi hija preguntó por qué los adultos siempre dicen "en cinco minutos" y después se demoran media hora.
Encontramos en el ropero una carta que el bisabuelo escribió en 1948 y que nunca llegó a enviar.
La gotera del baño nos obligó a aprender, en una sola tarde, todo lo que no sabíamos de cañerías.
`),
    naturaleza2: lista(`
Los pulpos tienen tres corazones y son capaces de cambiar de color en menos de un segundo.
Después de la lluvia, el bosque huele a tierra mojada y los caracoles salen a cruzar los senderos.
Una sola abeja visita miles de flores para producir apenas una cucharadita de miel en toda su vida.
Las ballenas jorobadas recorren miles de kilómetros cada año entre las aguas frías y las tropicales.
El colibrí puede volar hacia atrás y mover las alas decenas de veces en lo que dura un parpadeo.
Los anillos del tronco cuentan la edad del árbol y también dicen qué años fueron secos o lluviosos.
Vimos un zorro cruzar el camino con toda calma, como si los extraños en ese lugar fuéramos nosotros.
Los murciélagos se orientan en la oscuridad con sonidos tan agudos que el oído humano no los percibe.
El musgo no tiene raíces verdaderas: absorbe el agua directamente por sus hojas diminutas.
Las hormigas dejan un rastro de olor para que las demás encuentren el camino hacia la comida.
En otoño, las hojas pierden el verde y dejan ver los amarillos y naranjas que estaban escondidos.
¿Has notado que los grillos cantan más rápido en las noches calurosas y más lento cuando refresca?
Los elefantes se comunican con sonidos muy graves que pueden oírse a varios kilómetros de distancia.
El pingüino emperador aguanta el invierno antártico apretado junto a cientos de compañeros.
Una bandada cambió de rumbo en el aire, toda al mismo tiempo, como si obedeciera una orden secreta.
Las raíces de algunos árboles se conectan con hongos del suelo, que les ayudan a conseguir agua y minerales.
`),
    ciencia2: lista(`
La luz del Sol tarda poco más de ocho minutos en llegar hasta nosotros, así que siempre vemos su pasado.
Un experimento que falla también enseña, siempre que anotes con cuidado qué hiciste y qué ocurrió.
En la Luna pesarías la sexta parte de lo que pesas aquí, aunque tu cuerpo tendría la misma masa.
Las estrellas no parpadean: es el aire de nuestra atmósfera el que desvía su luz antes de que la veamos.
El agua es una sustancia curiosa, porque al congelarse ocupa más espacio y por eso el hielo flota.
Una hipótesis no es una simple ocurrencia: tiene que poder ponerse a prueba y, si corresponde, descartarse.
Júpiter es tan grande que dentro de él cabrían más de mil planetas del tamaño de la Tierra.
El sonido viaja más rápido por el agua que por el aire, y todavía más rápido a través del acero.
La doctora Rojas repitió la medición cinco veces, porque un solo resultado no bastaba para estar segura.
Los imanes pierden fuerza cuando se calientan demasiado, pues el calor desordena su estructura interna.
¿Por qué el cielo es azul? Porque el aire dispersa mucho más la luz azul que la luz roja.
Saturno es famoso por sus anillos, formados sobre todo por trozos de hielo y de roca de muchos tamaños.
Con un vaso, un poco de aceite y agua con colorante puedes explicar qué es la densidad en dos minutos.
Los astronautas ven unos dieciséis amaneceres al día, porque su estación da la vuelta a la Tierra en hora y media.
El ADN guarda las instrucciones para construir un ser vivo en un código de apenas cuatro letras.
Un eclipse total de Sol ocurre cuando la Luna se interpone justo entre la Tierra y nuestra estrella.
`),
    historia2: lista(`
La imprenta de tipos móviles permitió copiar en días los libros que antes tomaban meses de trabajo a mano.
Los romanos construyeron caminos tan firmes que algunos tramos todavía se usan dos mil años después.
En el Imperio incaico, los mensajeros corrían por relevos y llevaban noticias a cientos de kilómetros.
La Gran Muralla china no se levantó de una vez: es la suma de obras hechas durante muchos siglos.
Antes de que existiera el reloj mecánico, la gente medía las horas con sombras, agua, arena y velas.
El primer viaje alrededor del mundo partió en 1519 con cinco naves, y solo una logró regresar.
Los egipcios escribían sobre papiro, un material que fabricaban con los tallos de una planta del Nilo.
¿Cómo movieron los antiguos rapanuis sus enormes estatuas de piedra? Aún se discuten varias respuestas.
En 1804, Haití se convirtió en el primer país independiente de América Latina y el Caribe.
La piedra de Rosetta permitió descifrar los jeroglíficos porque repetía un mismo texto en tres escrituras.
Durante siglos la sal fue tan valiosa que se crearon rutas enteras solo para transportarla.
Los mayas observaban el cielo con gran precisión y llevaban varios calendarios al mismo tiempo.
La Revolución Industrial cambió el campo por la fábrica y llenó las ciudades de humo y de trabajo.
En la antigua Atenas se votaba en asambleas, aunque las mujeres y los esclavos no podían participar.
El telégrafo redujo a minutos lo que antes tardaba semanas en llegar por barco o a caballo.
La Segunda Guerra Mundial terminó en 1945, después de seis años que cambiaron el mapa y la vida del mundo.
`),
    estudios2: lista(`
Estudiar un poco cada día funciona mejor que pasar una noche entera frente a los apuntes antes de la prueba.
La profesora nos pidió explicar el problema con nuestras palabras, sin fórmulas y en menos de un minuto.
Subrayar todo el texto es como no subrayar nada: elige solo la idea principal de cada párrafo.
Formamos un grupo de cuatro personas, y cada una quedó a cargo de resumir dos capítulos del libro.
Me equivoqué en la tercera pregunta porque no leí la palabra "excepto" que estaba al final del enunciado.
Si puedes enseñarle un tema a otra persona, es muy probable que ya lo hayas entendido de verdad.
La biblioteca abre a las ocho y media, pero las mesas junto a la ventana se ocupan en diez minutos.
Entregué el informe un día antes del plazo y pasé el fin de semana sin pensar en citas ni bibliografías.
¿Te sirve más hacer esquemas, repetir en voz alta o practicar con las pruebas de años anteriores?
Un buen resumen no copia frases del libro, sino que ordena las ideas y muestra cómo se relacionan.
Apagué el teléfono durante cuarenta minutos y avancé más que en toda la tarde del día anterior.
El curso de portugués empieza en marzo, tiene dos clases por semana y termina con un examen oral.
Mi compañera toma apuntes en dos columnas: a la izquierda las preguntas y a la derecha las respuestas.
Rendí el examen de matemáticas con los nervios de punta, y al final resultó más fácil que los ejercicios.
Cambiarse de carrera no es fracasar; a veces es la primera decisión que uno toma con calma.
El profesor de física llegó con una bicicleta y la usó toda la clase para explicar las palancas.
`),
    transporte2: lista(`
El metro se detuvo entre dos estaciones y, por primera vez en años, los pasajeros empezaron a conversar.
Una ciclovía bien diseñada no termina de golpe en una esquina ni obliga a subir a la vereda.
A las siete de la mañana cabe una persona más en el bus, pero solo si nadie respira demasiado fuerte.
El semáforo de la avenida dura noventa segundos en rojo, y muchos peatones prefieren no esperarlo.
Cambiaron el recorrido del bus 210, así que ahora debo caminar tres cuadras más para llegar a la oficina.
Si dejas el auto en casa dos días a la semana, ahorras combustible y también unas cuantas rabias.
El plano del barrio antiguo parece un laberinto: calles curvas, pasajes sin salida y plazas diminutas.
Entre las seis y las ocho de la tarde, el puente se convierte en un estacionamiento con vista al río.
La nueva línea del tren une la costa con el centro en cincuenta minutos y para en once estaciones.
¿Bajan en la próxima? Entonces pidan permiso con tiempo, porque la puerta se cierra muy rápido.
El conductor esperó a la señora que venía corriendo, y todo el bus aplaudió cuando ella subió.
Un buen casco debe quedar firme, cubrir la frente y cambiarse después de un golpe fuerte.
Mi calle era silenciosa hasta que la aplicación de mapas la descubrió como atajo hacia la autopista.
Los domingos cierran la avenida principal, y donde había autos aparecen patines, coches de guagua y perros.
Plantaron cuarenta árboles en el paseo peatonal; en unos años dará gusto caminar ahí al mediodía.
Perdí la tarjeta del transporte un lunes, justo a la hora en que la fila para comprar otra daba vuelta la esquina.
`),
    geografia2: lista(`
El Amazonas lleva más agua que cualquier otro río del planeta y nace en las alturas de los Andes peruanos.
El desierto de Atacama es tan seco que algunas de sus estaciones han pasado años sin registrar lluvia.
Rusia ocupa la mayor superficie de todos los países y se extiende por once husos horarios.
El monte Everest marca la frontera entre Nepal y China, y su cumbre supera los 8.800 metros de altura.
Una isla rodeada de otras islas forma un archipiélago; Indonesia, por ejemplo, tiene más de trece mil.
El canal de Panamá une dos océanos y evita que los barcos tengan que rodear todo el continente.
En Islandia conviven los glaciares con los volcanes, y el agua caliente del subsuelo calefacciona las casas.
Bolivia y Paraguay son los únicos dos países de América del Sur que no tienen salida al mar.
El mar Muerto es tan salado que casi cualquier persona flota en él sin hacer ningún esfuerzo.
¿Sabías que Estambul tiene barrios en dos continentes, separados por un estrecho lleno de barcos?
África es el continente con más países, y el Sahara ocupa buena parte de su territorio del norte.
Las cataratas del Iguazú están en la frontera de Argentina y Brasil, en medio de una selva húmeda.
El lago Titicaca se encuentra a más de 3.800 metros de altura y lo comparten Perú y Bolivia.
Los meridianos van de polo a polo y los paralelos rodean la Tierra; juntos permiten ubicar cualquier punto.
Groenlandia es la isla más grande del mundo, y la mayor parte de su superficie está cubierta de hielo.
En el hemisferio sur el invierno empieza en junio, justo cuando en el norte llegan las vacaciones de verano.
`),
    tecnologia2: lista(`
Una contraseña larga, formada por varias palabras sin relación, es más segura que una corta con símbolos raros.
El programa funcionaba perfecto en mi computador, pero dejó de abrir apenas lo instalé en el del cliente.
Haz una copia de tus archivos en un disco externo y otra en la nube; una sola copia no es suficiente.
Antes de llamar al técnico, apaga el equipo, espera diez segundos y vuelve a encenderlo.
Si un mensaje te apura para que entregues tu clave, desconfía: ningún banco serio la pide por correo.
La primera computadora que usó mi papá ocupaba un escritorio completo y tenía menos memoria que un reloj actual.
Actualizar el sistema toma algunos minutos, pero corrige fallas que otras personas podrían aprovechar.
¿De verdad necesitas esa aplicación, o la instalaste hace dos años y nunca más la abriste?
El robot limpia el piso todas las mañanas y, sin falta, queda atrapado debajo del mismo sillón.
Un buen diseño se nota poco: la persona encuentra lo que busca sin tener que leer un manual.
Pasé tres horas buscando el error del código, y resultó ser una coma que faltaba en la línea ocho.
La inteligencia artificial puede redactar un borrador, pero conviene que una persona revise los datos.
Cambié las notificaciones por un horario fijo para revisar mensajes, y ahora termino el trabajo antes.
El cable submarino que lleva internet entre continentes es apenas más grueso que una manguera de jardín.
Guarda el archivo con un nombre claro y con la fecha, en vez de llamarlo "final definitivo 3".
La batería del teléfono dura más si bajas el brillo de la pantalla y cierras lo que no estás usando.
`),
    salud2: lista(`
Los adultos necesitan, en general, entre siete y nueve horas de sueño para rendir bien durante el día.
Apoya los dos pies en el suelo, relaja los hombros y mantén las muñecas rectas mientras escribes.
Lavarse las manos con agua y jabón durante veinte segundos evita muchas de las infecciones comunes.
La doctora me recomendó caminar media hora diaria y dejar el ascensor solo para las compras pesadas.
Cada veinte minutos frente a la pantalla, descansa la vista mirando algo lejano durante unos segundos.
El dolor de espalda mejoró cuando cambié la silla, subí el monitor y empecé a levantarme cada hora.
Un vaso de agua a media mañana puede quitarte ese cansancio que parecía pedir otra taza de café.
¿Hace cuánto que no te haces un chequeo? Pide la hora hoy, antes de que se te vuelva a olvidar.
Respirar lento, contando hasta cuatro al inhalar y hasta seis al exhalar, ayuda a calmar los nervios.
Conversar con alguien de confianza no resuelve todos los problemas, pero hace que pesen un poco menos.
Las frutas enteras son mejores que los jugos, porque conservan la fibra y dejan satisfecho por más rato.
Si vas a tomar sol, usa protector, renuévalo cada dos horas y busca la sombra cerca del mediodía.
Guardó los remedios en un estante alto, lejos de los niños, y botó los que ya estaban vencidos.
Dormir con el teléfono fuera de la pieza fue difícil la primera semana y un alivio desde la segunda.
Los ejercicios de fuerza no son solo para jóvenes: ayudan a cuidar los huesos a cualquier edad.
Pedir ayuda a un psicólogo es tan normal como ir al dentista cuando duele una muela.
`),
    ambiente2: lista(`
Una llave que gotea puede perder decenas de litros al día, y muchas veces se arregla con una goma nueva.
Separar el vidrio, el cartón y las latas toma dos minutos y evita que terminen en un vertedero.
Con las cáscaras de fruta y las hojas secas hicimos compost, y el huerto lo agradeció esa primavera.
Los humedales filtran el agua, frenan las inundaciones y dan refugio a cientos de especies de aves.
Apagar los equipos en vez de dejarlos en espera reduce la cuenta de la luz sin ningún sacrificio.
Los voluntarios juntaron doscientas bolsas de basura en la playa, y la mitad eran envases plásticos.
Reparar una chaqueta cuesta menos que comprar otra y ahorra toda el agua que se usa para fabricarla.
¿Cuántas bolsas plásticas tienes guardadas dentro de otra bolsa plástica en tu cocina?
Un árbol adulto da sombra, refresca la calle y retiene parte del polvo que flota en el aire.
Los paneles solares del colegio producen energía incluso en los días nublados, aunque bastante menos.
La escuela cambió los vasos desechables por tazas, y cada curso se encarga de lavar las suyas.
Comprar verduras de temporada suele ser más barato y reduce los viajes que hace cada alimento.
El viento mueve las aspas de los molinos en la costa y da electricidad a miles de hogares.
Los glaciares guardan buena parte del agua dulce del planeta, y muchos están retrocediendo cada año.
Regar el jardín al amanecer o al atardecer evita que el sol evapore el agua antes de llegar a las raíces.
El río volvió a tener peces diez años después de que las fábricas dejaran de botar sus residuos.
`),
    negocios2: lista(`
La primera venta nos costó tres meses de trabajo; la segunda llegó sola, por recomendación de un cliente.
Antes de fijar el precio, suma los materiales, el tiempo, el arriendo y los impuestos que debes pagar.
Un cliente molesto que recibe una respuesta rápida y honesta puede convertirse en el más fiel de todos.
Abrieron la panadería con un horno usado, dos bandejas y una lista de pedidos escrita a mano.
La reunión duró una hora y media, aunque todo lo importante se dijo en los primeros diez minutos.
Vender más no siempre significa ganar más, sobre todo cuando cada pedido nuevo sale a pérdida.
Preparamos una propuesta de dos páginas: el problema, la solución, el plazo y el costo total.
¿Qué hace diferente a tu tienda de las otras cinco que hay en la misma cuadra?
Conviene separar la cuenta de la empresa de la personal desde el primer día, aunque el negocio sea chico.
El proveedor subió los precios un 12 %, así que tuvimos que renegociar el contrato completo.
Contratamos a una persona para la bodega, y en un mes ordenó lo que llevaba tres años perdido.
Probamos dos versiones del anuncio durante una semana y nos quedamos con la que trajo más visitas.
La socia de Andrés se ocupa de los números, y él prefiere atender al público y diseñar los productos.
Un buen vendedor escucha primero, pregunta después y recién al final muestra lo que tiene.
Cerramos el año con ganancias modestas, sin deudas y con una lista de espera para el verano.
Decir que no a un pedido imposible cuida tu prestigio más que aceptarlo y entregar tarde.
`),
    arte2: lista(`
La orquesta afinó durante unos minutos, se apagaron las luces y nadie volvió a toser en la sala.
Van Gogh vendió muy pocos cuadros en vida, y hoy sus pinturas están entre las más visitadas del mundo.
La película no explica el final, y por eso seguimos discutiéndolo una semana después de verla.
Aprendió a tocar la guitarra con un instrumento prestado y las canciones que sonaban en la radio.
Frida Kahlo pintó muchos autorretratos, porque pasaba largo tiempo sola y era el tema que mejor conocía.
El escultor decía que la figura ya estaba dentro de la piedra y que él solo quitaba lo que sobraba.
Las primeras películas no tenían sonido, así que un pianista acompañaba la función en vivo.
¿Qué canción escuchas cuando necesitas concentrarte y cuál cuando quieres ordenar la casa rápido?
La actriz olvidó una línea completa, improvisó otra mejor y el director decidió dejarla en la obra.
Un mural de cuarenta metros cubre ahora la pared gris donde antes solo había carteles viejos.
El bajo casi no se nota en una canción, hasta que alguien lo quita y todo se siente vacío.
Mezclando azul y amarillo se obtiene el verde, pero lograr el tono exacto puede tomar toda la tarde.
Las fotos en blanco y negro obligan a mirar la luz, las formas y las expresiones de las personas.
Bailaron la última pieza descalzos, con la sala casi vacía y los músicos guardando los instrumentos.
El museo abre gratis los domingos, y a las once ya hay una fila de familias que da vuelta la plaza.
La novela tiene cuatrocientas páginas, pero el personaje más querido aparece solo en doce.
`),
    dinero2: lista(`
Anotar cada gasto durante un mes muestra con claridad en qué se va el dinero que creías ahorrar.
Una oferta no es un ahorro si compras algo que no necesitabas, aunque tenga la mitad de descuento.
Antes de pedir un crédito, compara el costo total y no solamente el valor de la cuota mensual.
Guardamos el diez por ciento del sueldo apenas llega, porque a fin de mes ya no queda nada.
El kilo de paltas subió tanto que ahora las compramos de a una, como si fueran joyas.
Conviene tener un fondo para emergencias que cubra al menos tres meses de gastos básicos.
¿Pagas con tarjeta y pides la boleta, o prefieres efectivo para sentir cuánto estás gastando?
Revisé la cuenta del teléfono y descubrí que pagaba un servicio que nunca había pedido.
Comprar al por mayor resulta más barato siempre que alcances a usar todo antes de que se venza.
La vendedora nos hizo una rebaja de $8.000 porque la mesa tenía un rasguño casi invisible.
Si algo promete ganancias seguras, rápidas y sin riesgo, lo más probable es que sea una estafa.
Vendimos la bicicleta que nadie usaba y con ese dinero pagamos las clases de natación.
Los intereses de una deuda pequeña crecen en silencio, hasta que un día ya no es tan pequeña.
Hice una lista antes de ir al supermercado y volví, por primera vez, sin galletas ni velas.
El arriendo se lleva un tercio de mi sueldo; el resto se reparte entre comida, cuentas y transporte.
Mi abuela guardaba monedas en un tarro de café, y con ellas compró su primera máquina de coser.
`),
    juegos2: lista(`
Llegué al último nivel con una sola vida, y justo entonces mi hermano pasó delante de la pantalla.
Una partida de ajedrez puede tener más jugadas posibles que granos de arena todas las playas.
El rompecabezas de mil piezas nos tomó tres semanas, y al final faltaba una: la tenía el perro.
Jugamos a las cartas hasta la medianoche, y mi abuela nos ganó siete veces sin perder la sonrisa.
Los mejores juegos se aprenden en cinco minutos, pero se necesitan años para dominarlos.
Nadie leyó las instrucciones completas, así que inventamos reglas nuevas en la mitad del juego.
Colecciono estampillas desde los nueve años, y la más valiosa llegó pegada en una carta sin abrir.
¿Prefieres jugar en equipo, con todos gritando órdenes, o avanzar a solas y a tu propio ritmo?
Guardé la partida antes de enfrentar al dragón, y menos mal, porque perdí las primeras once veces.
Tejer parece un pasatiempo tranquilo, hasta que descubres un error veinte filas más abajo.
Los dados de seis caras son antiquísimos: se han encontrado algunos de hace miles de años.
El sábado armamos un torneo con dieciséis participantes, una planilla y un premio de chocolate.
Mi vecino construye aviones en miniatura y conoce la historia de cada uno de los modelos.
Resolver el crucigrama del domingo es fácil hasta llegar a los ríos de Asia y las notas musicales.
El juego tenía gráficos sencillos, pero una historia tan buena que nadie quiso saltarse los diálogos.
Perder con elegancia también se entrena: se saluda al rival, se guardan las fichas y se pide revancha.
`),
    mitos2: lista(`
Ícaro voló demasiado cerca del sol, la cera de sus alas se derritió y cayó al mar.
Dicen que el Caleuche navega de noche entre las islas, iluminado y con música a bordo.
Para salir del laberinto, Teseo siguió el hilo que Ariadna le había entregado en la entrada.
Según una leyenda guaraní, la yerba mate fue el regalo de una diosa agradecida con un anciano.
El rey Midas pidió que todo lo que tocara se volviera oro, y no tardó en arrepentirse al sentir hambre.
Los vikingos contaban que el trueno era el ruido del martillo de Thor golpeando a los gigantes.
Pandora abrió la caja por curiosidad, y de ella escaparon todos los males; adentro quedó la esperanza.
En la tradición mapuche, dos serpientes enormes lucharon y dieron forma a la tierra y al mar.
¿Y si el monstruo del lago fuera solo un tronco viejo que flota cuando sopla el viento?
La Llorona recorre la orilla del río, y los abuelos aseguran que su llanto se oye antes de la tormenta.
Sísifo empuja una roca cuesta arriba, y cada vez que llega a la cumbre, la piedra vuelve a caer.
Los egipcios creían que el corazón de los muertos se pesaba en una balanza contra una pluma.
El ave fénix arde en su propio nido, y de las cenizas nace otra, joven y con las plumas brillantes.
Quetzalcóatl, la serpiente emplumada, era para los pueblos de México el dios del viento y del saber.
En muchas aldeas se dejaba un plato de leche en la puerta para no enojar a los duendes de la casa.
El dragón aparece en cuentos de China y de Europa, pero allá trae la lluvia y acá guarda tesoros.
`),
    tramites2: lista(`
Lee el contrato completo antes de firmarlo, incluso la letra chica y los anexos del final.
Para renovar la licencia necesitas tu cédula vigente, un examen de la vista y bastante paciencia.
Saqué el número 87 y, cuando por fin me llamaron, faltaba una fotocopia que nadie había mencionado.
El plazo para presentar la solicitud vence el viernes a las 14:00 horas, sin excepciones.
Guarda una copia digital de tus documentos importantes, con nombres claros y en un lugar seguro.
Toda persona tiene derecho a recibir una explicación clara cuando le rechazan una solicitud.
El arrendatario debe avisar con sesenta días de anticipación si no desea renovar el contrato.
¿Trajo el certificado original o solo la copia? Sin el timbre no podemos ingresar su trámite.
La notaria revisó las firmas, puso tres timbres y nos entregó dos ejemplares de la escritura.
Puedes hacer el reclamo por internet, pero anota el número de ingreso para seguir su avance.
La garantía legal protege al comprador cuando el producto falla, aunque haya sido una oferta.
Firmamos el acuerdo ante un mediador y evitamos un juicio que habría durado varios años.
El formulario pide el segundo apellido, el domicilio actual y un teléfono de contacto.
Una ley publicada debe cumplirse aunque no la conozcas; por eso conviene informarse a tiempo.
Me enviaron de la ventanilla 4 a la 11, y de la 11 otra vez a la 4, donde todo había empezado.
El testamento estaba en un sobre cerrado, con instrucciones precisas y una frase final para cada nieto.
`),
    chile2: lista(`
En septiembre las casas se llenan de banderas, los niños encumbran volantines y todos comen empanadas.
La once chilena mezcla té, pan con palta, queso y una conversación que suele alargarse hasta la noche.
Valparaíso se recorre a pie, subiendo escaleras de colores y descansando en sus viejos ascensores.
Desde Arica hasta Punta Arenas hay miles de kilómetros, y en el camino caben casi todos los climas.
El pastel de choclo se sirve en fuente de greda, dorado por encima y con un toque dulce de albahaca.
En Chiloé, las iglesias de madera se levantaron con técnicas aprendidas de los constructores de barcos.
Cuando tiembla poco, los chilenos se miran, esperan unos segundos y siguen conversando.
Gabriela Mistral recibió el Premio Nobel en 1945, y Pablo Neruda lo obtuvo en 1971.
La cueca se baila con pañuelo, y la pareja se persigue en círculos sin llegar a tocarse.
¿Quieres pebre, mayonesa o palta en el completo? La respuesta puede dividir a una familia entera.
Las Torres del Paine cambian de color al amanecer, y muchos caminan de noche solo para verlo.
En Rapa Nui, los moáis dan la espalda al mar y miran hacia donde vivían las antiguas aldeas.
La Vega abre de madrugada, y a esa hora ya se oyen gritos que ofrecen tomates, zapallos y cilantro.
En el valle del Elqui las noches son tan claras que hay observatorios en varios de sus cerros.
Decimos "al tiro" cuando algo va a pasar enseguida, aunque ese enseguida pueda tardar una hora.
El curanto se cocina en un hoyo con piedras calientes, mariscos, carnes, papas y hojas de nalca.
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
    viajes3: lista(`
El tren nocturno salió a las 22:40 con media hora de atraso. Compartimos el camarote con un matrimonio de jubilados que llevaba termo, naranjas y un mapa de papel lleno de anotaciones; al amanecer ya nos habían invitado a su casa.
Viajar sin plan suena romántico, pero exige más disciplina de la que parece: hay que saber cuánto dinero queda, dónde se va a dormir y, sobre todo, cuándo conviene cambiar de idea y seguir de largo hasta el pueblo siguiente.
En la frontera nos pidieron abrir las maletas. El funcionario encontró un frasco de mermelada casera, lo miró con pena y dijo: "Esto no puede pasar". Nos sentamos en la vereda y lo terminamos entre cuatro, con pan y una sola cuchara.
La ciudad cambia según la hora: a las seis pertenece a los barrenderos y a los panaderos; a las diez, a los turistas; a las tres, a los gatos. Para conocerla de verdad, hay que caminarla al menos tres veces y en días distintos.
Quien viaja con niños descubre otra geografía. Los monumentos importan poco; en cambio, una fuente, una escalera mecánica o un perro dormido pueden ocupar la mañana entera, y al final suelen ser lo que todos recuerdan.
Los mapas antiguos dibujaban monstruos en los mares desconocidos. Hoy el teléfono indica cada calle y hasta la hora de cierre del café, pero todavía es posible perderse; basta con guardarlo en el bolsillo durante una tarde.
El hostal costaba 18.000 pesos e incluía desayuno, según el letrero. No decía que el desayuno era un huevo duro ni que la ducha caliente duraba tres minutos; aun así, la vista al lago nos hizo quedarnos dos noches más.
Aprender diez palabras del idioma local cambia por completo un viaje. Un saludo mal pronunciado provoca sonrisas, abre conversaciones y, con un poco de suerte, consigue la recomendación de un restaurante que no figura en ninguna guía.
El regreso también es parte del viaje. Uno abre la puerta, siente el olor de su propia casa y, durante unos segundos, la mira como si fuera ajena: los muebles, la luz de la ventana, el montón de cartas sin abrir en el suelo.
Subimos al mirador cuando faltaban veinte minutos para la puesta de sol. Había trípodes, vendedores de té y una pareja que discutía en voz baja; de pronto el cielo se volvió rojo y todos, incluso ellos, guardaron silencio.
Hay quienes coleccionan países como si fueran figuritas y quienes vuelven siempre al mismo pueblo. Los primeros acumulan anécdotas; los segundos, amistades. Ninguna de las dos formas es mejor, aunque cada grupo compadece un poco al otro.
La bicicleta resultó ser el ritmo perfecto: lo bastante rápida para avanzar 50 kilómetros al día y lo bastante lenta para oler los eucaliptos, saludar a los campesinos y detenerse cada vez que aparecía un puesto de fruta.
`),
    cocina3: lista(`
Cocinar para muchos es, ante todo, un problema de logística. El horno solo admite dos bandejas, la salsa no espera y siempre hay un invitado que llega temprano y pregunta, con la mejor intención: "¿Te ayudo en algo?".
La levadura es un organismo vivo que se alimenta de los azúcares de la harina y libera gas. Ese gas queda atrapado en la red elástica que se forma al amasar, y por eso el pan crece; si la masa pasa frío, el proceso se vuelve lento.
Mi abuela escribió sus recetas en un cuaderno de tapas azules. Las cantidades son un misterio: "harina, la que pida la masa", "una taza de las chicas", "horno fuerte hasta que huela bien". Seguirlas exige más memoria que balanza.
Cuando la carne toca una sartén muy caliente, su superficie se dora y aparecen cientos de aromas nuevos. Para lograrlo, debe estar seca y con espacio alrededor; si se amontona, suelta agua, se cuece y queda gris.
El ají llegó a Europa después de los viajes de Colón y en pocas décadas ya se cultivaba en India, China y Hungría. Hoy cuesta imaginar esas cocinas sin él, aunque hace seis siglos nadie lo conocía fuera de América.
En la cocina del restaurante nadie grita, contra lo que muestran las series. La jefa canta los pedidos, los demás responden "oído" y las manos siguen solas; el verdadero caos ocurre a las cuatro de la tarde, cuando falta cilantro.
Una receta es una partitura: indica las notas, no la interpretación. Dos personas pueden usar los mismos ingredientes, el mismo tiempo y la misma olla, y obtener platos distintos, porque una probó a la mitad y la otra no.
El tomate es una fruta para la botánica y una verdura para la cocina. La discusión parece inútil, hasta que alguien pone tomate en la ensalada de frutas; entonces todos descubren que saber no es lo mismo que cocinar.
Congelar bien es un arte modesto. Hay que enfriar primero, dividir en porciones, quitar el aire del envase y anotar la fecha; de lo contrario, en marzo aparecerá un bloque misterioso que podría ser salsa, sopa o postre.
Preparamos mermelada de mora con dos kilos de fruta, un kilo de azúcar y el jugo de un limón. Hirvió casi una hora, salpicó las paredes y llenó siete frascos; el octavo, a medio llenar, no sobrevivió al desayuno.
El umami es el quinto sabor básico, junto con el dulce, el salado, el ácido y el amargo. Lo describió un químico japonés en 1908, después de preguntarse por qué el caldo de algas de su casa resultaba tan sabroso.
Los cuchillos se afilan, las tablas se secan de pie y las sartenes de hierro nunca se dejan en remojo. Son reglas simples; sin embargo, casi todas las discusiones de nuestra cocina compartida empezaron por una de ellas.
`),
    deportes3: lista(`
A falta de diez segundos, la entrenadora pidió tiempo. No dibujó ninguna jugada: miró a cada una de sus jugadoras y dijo que confiaba en ellas. El último tiro dio en el aro, giró dos veces y, para alivio de todos, entró.
El cuerpo no mejora mientras se entrena, sino después. El ejercicio provoca un pequeño desgaste, y el descanso, la comida y el sueño lo reparan con algo de ventaja; quien se salta esa parte solo acumula cansancio.
En 1968, Bob Beamon saltó 8,90 metros en los Juegos Olímpicos de México. La marca superó el récord anterior por más de medio metro, y el instrumento de medición no alcanzaba: tuvieron que usar una huincha común.
El portero vive en otro tiempo. Durante ochenta minutos observa, ordena y espera; luego, en menos de un segundo, debe decidir hacia dónde lanzarse. Si acierta, cumplió con su trabajo; si falla, lo recordarán toda la semana.
Correr con otras personas tiene un efecto curioso: el esfuerzo parece menor y los kilómetros pasan antes. Nuestro grupo se reúne los martes a las 6:30, con lluvia o sin ella, y nadie sabe bien quién lo organiza.
La natación engaña al principiante, que gasta su energía peleando con el agua. Con los meses aprende a deslizarse, a respirar cada tres brazadas y a mirar el fondo; entonces descubre que avanzar más exige hacer menos.
El estadio fue construido en 1938 y tiene lugar para 12.000 personas, aunque los vecinos juran que en la final del 74 entraron veinte mil. No hay fotos que lo prueben, pero tampoco hay nadie dispuesto a discutirlo.
Un partido de tenis puede durar menos de una hora o más de once: el más largo de la historia, en Wimbledon, se jugó en tres días de 2010. El quinto set terminó 70 a 68, y el marcador electrónico dejó de funcionar.
La montaña no se conquista; en el mejor de los casos, permite subir. A 300 metros de la cumbre el viento cambió, el guía miró las nubes y ordenó bajar. Nadie protestó, porque la cima seguiría ahí el año siguiente.
En las carreras de relevos se gana o se pierde en veinte metros. Las corredoras practican el cambio cientos de veces, a ciegas y a toda velocidad, hasta que la mano sabe dónde estará el testigo sin necesidad de mirarlo.
Mi padre nunca faltó a mis partidos, aunque no entendía las reglas. Aplaudía los saques, los errores y hasta los cambios de cancha; una vez felicitó al árbitro, convencido de que era el capitán del equipo contrario.
La silla de ruedas de básquetbol tiene las ruedas inclinadas, lo que le da estabilidad y permite girar muy rápido. Tras probarla durante una mañana, los jugadores del otro equipo salieron sin aliento y con las palmas rojas.
`),
    familia3: lista(`
La casa tenía una sola regla escrita: "El último en levantarse hace el café". Mi hermano la cumplió durante años con sospechosa puntualidad, hasta que descubrimos que ponía el despertador para levantarse penúltimo.
Ordenar el ropero de la abuela nos tomó un fin de semana. Entre abrigos y sábanas aparecieron tres relojes detenidos, un carné de biblioteca de 1956 y un vestido de novia que, según ella, había perdido en una mudanza.
Los hijos crecen de noche, en silencio. Un domingo cualquiera uno descubre que el pantalón les queda corto, que ya alcanzan el estante alto y que ahora son ellos quienes explican, con paciencia, cómo funciona el control remoto.
Mi tía Carmen llama todos los jueves a las ocho en punto. Primero pregunta por la salud, después por el trabajo y, al final, como si recién lo recordara, cuenta la noticia que la hizo tomar el teléfono.
Compartir una pieza entre tres hermanos obliga a negociar fronteras. Pusimos una cinta en el suelo, redactamos un tratado y nombramos a la perra como juez; la paz duró once días, hasta que alguien movió la cinta.
El almuerzo del domingo empieza a la una, aunque nadie llega antes de las dos. Hay una mesa grande, otra para los niños y una silla extra, porque en esta familia siempre aparece alguien que "solo pasaba a saludar".
Adoptamos al gato porque era tranquilo. Lo fue durante las primeras 48 horas; luego trepó las cortinas, botó dos floreros y se instaló sobre el teclado, desde donde nos observa con el aire de quien paga las cuentas.
Aprender a cocinar con mi papá fue aprender a conversar con él. Mientras picábamos cebolla, contaba historias de su juventud que jamás mencionaba en la mesa; nunca supe si lloraba por ellas o por la cebolla.
La mudanza cabía en un camión mediano, pero la vida en esa casa no. Quedaron las marcas de estatura en el marco de la puerta, el limonero que plantamos en 2009 y un tornillo que nunca supimos qué sujetaba.
Los abuelos se escriben mensajes desde piezas distintas. Ella envía recordatorios ("la pastilla de las cinco"); él responde con dibujos de flores. Llevan 52 años casados y aseguran que el secreto es tener dos televisores.
Repartir las tareas parece sencillo hasta que hay que definir qué significa "limpio". Para uno basta con barrer; para otra, falta mover los muebles. Al final hicimos una lista con dieciocho puntos y un espacio para reclamos.
El bebé aprendió a decir "no" antes que "mamá", y desde entonces lo usa para todo: el puré, el baño, los zapatos y también los helados, que rechaza con firmeza mientras abre la boca y estira las dos manos.
`),
    naturaleza3: lista(`
El bosque nativo no es un conjunto de árboles, sino una conversación. Los hongos llevan nutrientes de una raíz a otra, las aves reparten semillas y los troncos caídos, lejos de ser basura, alimentan a la generación siguiente.
Las tortugas marinas regresan a desovar cerca de la playa donde nacieron, a veces tras recorrer miles de kilómetros. Se cree que se orientan por el campo magnético de la Tierra, como si llevaran una brújula incorporada.
El cóndor andino puede superar los tres metros de una punta a otra de sus alas. Casi no las bate: busca corrientes de aire tibio, sube en círculos y planea durante horas, gastando muy poca energía para un ave tan pesada.
Tras el incendio, la ladera quedó negra y en silencio. Al segundo invierno aparecieron pequeños brotes verdes; al cuarto volvieron los insectos y, detrás de ellos, los pájaros. El bosque adulto, en cambio, tardará un siglo.
Los arrecifes de coral ocupan una parte mínima del fondo marino, pero dan refugio a cerca de una cuarta parte de las especies del océano. Cuando el agua se calienta demasiado, pierden sus algas, su color y su alimento.
La araña no teje al azar. Primero tiende un puente, luego los radios y al final la espiral pegajosa; si el viento rompe la tela, muchas especies se comen los restos y usan esa proteína para construir otra durante la noche.
En el humedal amanece por capas: suena primero el sapo, después el pato y, cuando la niebla se levanta, las garzas. A las siete, el lugar es tan ruidoso como una feria, aunque no haya ni una sola persona a la vista.
El desierto parece vacío hasta que llueve. Entonces, semillas que esperaron años bajo la arena germinan en pocos días y cubren los llanos de flores; insectos, lagartijas y zorros acuden al banquete antes de que termine.
Los lobos viven en grupos familiares, y no en manadas gobernadas a golpes, como se creyó durante décadas. El investigador que difundió aquella idea la corrigió después, pero el mito ya se había escapado del corral.
Una secuoya puede vivir más de dos mil años y resistir numerosos incendios gracias a su corteza gruesa. Algunas de las que hoy visitan los turistas ya eran árboles adultos cuando cayó el Imperio romano de Occidente.
El pulpo resuelve laberintos, abre frascos y reconoce a sus cuidadores. Lo hace con un sistema nervioso muy distinto al nuestro: buena parte de sus neuronas no está en la cabeza, sino repartida en los ocho brazos.
La migración empieza sin que nadie dé la orden. Los días se acortan, baja la temperatura y millones de aves parten hacia el sur; algunas pesan menos que una moneda y cruzan el mar abierto sin detenerse a comer.
`),
    ciencia3: lista(`
La ciencia avanza menos por los "¡eureka!" que por los "qué raro". En 1928, Alexander Fleming notó que un hongo había arruinado uno de sus cultivos de bacterias; en vez de botarlo, se preguntó por qué, y así empezó la penicilina.
Una célula humana guarda cerca de dos metros de ADN en un núcleo más pequeño que un grano de polvo. Lo consigue enrollándolo sobre proteínas, igual que un hilo en miles de carretes, y desplegando solo lo que necesita leer.
La sonda Voyager 1 despegó en 1977 y todavía envía datos desde fuera de la burbuja de partículas que rodea al Sol. Su señal, más débil que la de un juguete, tarda cerca de un día en llegar hasta las antenas de la Tierra.
Marie Curie fue la primera persona en ganar dos premios Nobel, y lo hizo en disciplinas distintas: física en 1903 y química en 1911. Sus cuadernos siguen siendo radiactivos y se guardan en cajas forradas en plomo.
Correlación no es causa. En verano aumentan las ventas de helados y también los rescates en la playa; nadie diría que el helado provoca accidentes. El calor explica ambas cosas, y por eso conviene buscar siempre un tercer factor.
Los agujeros negros no son aspiradoras cósmicas. Si el Sol fuera reemplazado por uno de igual masa, los planetas seguirían girando en sus mismas órbitas, aunque a oscuras; el peligro solo aparece al acercarse demasiado.
Las vacunas entrenan al sistema inmune sin exponerlo a la enfermedad completa. Le muestran una pieza del microbio, a veces solo las instrucciones para fabricarla, y el cuerpo aprende a reconocerlo antes del encuentro real.
Un segundo se define hoy por las vibraciones del átomo de cesio: exactamente 9.192.631.770 oscilaciones. Gracias a esa precisión funcionan los satélites de navegación, que con relojes comunes fallarían por varios kilómetros.
La tabla periódica nació incompleta, y ese fue su mérito. En 1869, Mendeléyev dejó espacios vacíos y predijo las propiedades de elementos que nadie había visto; cuando se descubrieron, calzaron en su lugar casi a la perfección.
Vemos solo una franja diminuta de la luz que existe. Las abejas distinguen dibujos ultravioleta en los pétalos, y algunas serpientes perciben el calor de sus presas; el mundo, literalmente, no se ve igual desde otros ojos.
El método científico no garantiza la verdad, pero sí una forma ordenada de equivocarse menos. Exige publicar los datos, describir los pasos y aceptar que otra persona, en otro laboratorio, repita la prueba y obtenga algo distinto.
Las placas que forman la corteza terrestre se mueven unos pocos centímetros al año, más o menos lo que crece una uña. Parece insignificante; sin embargo, ese lento empujón levantó los Andes y sigue provocando terremotos.
`),
    historia3: lista(`
En 1492 confluyeron dos mundos que se ignoraban. Los europeos llevaron caballos, trigo y enfermedades; de vuelta viajaron la papa, el maíz y el tomate. Aquel intercambio cambió las dietas, los paisajes y la población de varios continentes.
La biblioteca de Alejandría no desapareció en una sola noche de fuego, como cuenta la leyenda. Su final fue más lento y más triste: guerras, falta de dinero, sabios expulsados y rollos que nadie volvió a copiar.
Constantinopla resistió durante siglos detrás de una triple muralla. En 1453 cayó ante el ejército otomano, que usó cañones enormes y trasladó parte de su flota por tierra, sobre troncos engrasados, para entrar al puerto.
La peste negra mató en pocos años a cerca de un tercio de la población europea. Faltaron campesinos, subieron los salarios y muchos siervos exigieron mejores condiciones; las sociedades que salieron de ella ya no eran las mismas.
Los incas gobernaron un territorio inmenso sin escritura alfabética. Registraban cosechas, tributos y habitantes en quipus, conjuntos de cuerdas anudadas cuyo significado completo todavía intentan descifrar los especialistas.
El 20 de julio de 1969, unos seiscientos millones de personas vieron por televisión cómo Neil Armstrong bajaba una escalera. La nave en que llegó tenía menos capacidad de cálculo que cualquiera de los teléfonos actuales.
Las mujeres votaron por primera vez en una elección nacional en Nueva Zelanda, en 1893. En otros países la espera fue mucho más larga: en Chile sufragaron para presidente en 1952, y en Suiza el derecho llegó en 1971.
El muro de Berlín cayó, en parte, por una confusión. El 9 de noviembre de 1989, un vocero anunció nuevas reglas de viaje y, al preguntarle desde cuándo regían, revisó sus papeles y contestó que de inmediato.
La Ruta de la Seda nunca fue un solo camino, sino una red de senderos, oasis y mercados. Por ella circularon telas y especias, pero también religiones, inventos y palabras; pocos comerciantes la recorrían entera.
Los barcos vikingos eran largos, livianos y de poco calado, lo que les permitía cruzar el mar y remontar ríos. Con ellos llegaron a Norteamérica cerca del año 1000, casi cinco siglos antes que Colón.
Toussaint Louverture nació esclavo y terminó al frente de una revolución. Murió preso en Francia en 1803, pocos meses antes de que Haití proclamara su independencia y derrotara la idea de que aquel orden era invencible.
Escribir la historia exige desconfiar un poco de todos. Las cartas exageran, los monumentos omiten y los vencedores publican primero; por eso los historiadores comparan fuentes, revisan fechas y se preguntan quién falta en el relato.
`),
    estudios3: lista(`
La memoria mejora cuando se la obliga a trabajar. Leer cinco veces un capítulo da una agradable sensación de dominio; cerrar el libro e intentar explicarlo, en cambio, revela los vacíos y, de paso, ayuda a llenarlos.
Defendió su tesis un martes, ante tres profesores y una planta de plástico. Había preparado respuestas para cincuenta preguntas; le hicieron cuatro, y la más difícil fue la primera: "¿Por qué eligió este tema?".
La beca cubría la matrícula, pero no el arriendo ni la comida. Durante dos años dio clases particulares, atendió una fotocopiadora y estudió en el bus; cuando recibió el título, dijo que la mitad era de su mamá.
Un buen profesor no es el que más sabe, sino el que recuerda cómo era no saber. Anticipa la duda, busca otro ejemplo y espera; ese silencio de cinco segundos, tan incómodo, es donde muchos estudiantes por fin piensan.
Citar las fuentes no es un capricho de la universidad. Permite comprobar los datos, reconoce el trabajo ajeno y muestra el camino recorrido; copiar sin decirlo, aunque sea un párrafo, rompe la confianza que sostiene todo lo demás.
Estudiar de noche tiene su encanto: la casa en silencio, la lámpara, el té que se enfría. También tiene su precio, porque dormir es justo lo que el cerebro necesita para fijar lo aprendido durante el día.
La orientadora no me dijo qué carrera seguir. Me hizo escribir tres listas: lo que hacía bien, lo que me gustaba y lo que el mundo necesitaba. La respuesta no estaba en ninguna, pero sí en una palabra que se repetía.
Aprender un idioma de adulto exige perder la vergüenza. Hay que pedir pan con frases torcidas, confundir los tiempos verbales y reírse a destiempo; un día, sin previo aviso, uno entiende un chiste y todo parece valer la pena.
El examen tenía cuarenta preguntas y noventa minutos. Contesté primero las que sabía, marqué las dudosas y dejé las imposibles para el final; aun así, el lápiz se quedó sin punta en la 38, como si también estuviera agotado.
La escuela rural tiene una sola sala y catorce alumnos de seis cursos distintos. Mientras los mayores resuelven fracciones, los pequeños dibujan letras; a veces los papeles se invierten, y todos salen ganando con el cambio.
Divide el proyecto en partes tan pequeñas que dé risa postergarlas: abrir el archivo, escribir el título, buscar un artículo. Empezar suele ser lo más pesado; después, el trabajo avanza casi por su propio impulso.
Volvió a estudiar a los 61 años, cuando sus hijos ya habían terminado. Se sentaba en primera fila, preguntaba sin timidez y llegaba con galletas los viernes; al graduarse, el curso completo se puso de pie para aplaudir.
`),
    transporte3: lista(`
Las ciudades que más han reducido sus atascos no lo lograron construyendo autopistas. Cada pista nueva atrae más autos y, en pocos años, vuelve a llenarse; lo que funciona es ofrecer alternativas cómodas, frecuentes y puntuales.
A las 7:52 el metro llega repleto; a las 7:55, también. Los pasajeros habituales conocen el truco: caminar hasta el último vagón, dejar la mochila en el suelo y no mirar el reloj, porque el tiempo no avanza por eso.
El primer metro del mundo se inauguró en Londres en 1863 y funcionaba con locomotoras a vapor. Los túneles se llenaban de humo, pero el público, encantado con la velocidad, hizo unos treinta mil viajes el primer día.
Diseñar una vereda parece simple. Sin embargo, por ella deben pasar una silla de ruedas, un coche doble, un vendedor de flores y una persona que mira su teléfono; si no caben los cuatro, la vereda está mal hecha.
El chofer del recorrido nocturno conoce a sus pasajeros por la parada en que suben. Está la enfermera de las once, el cocinero de las doce y el músico de la una, que a veces, cuando el bus va vacío, toca para todos.
Un paso de cebra elevado obliga a frenar sin necesidad de carteles ni de multas. Es una solución barata, casi invisible, que reduce los atropellos; lo difícil, según la ingeniera, es convencer a quienes van apurados.
La estación abandonada se convirtió en mercado, y el andén número dos, en librería. Todavía se conserva el reloj, detenido a las 5:17, hora en que pasó el último tren; nadie ha querido repararlo, por respeto o por pereza.
En hora punta, una pista de autos mueve cerca de dos mil personas por hora; la misma pista, destinada a buses frecuentes, puede mover varias veces esa cantidad. El espacio es idéntico: lo que cambia es cómo se reparte.
Mi vecino tardó un mes en atreverse a ir al trabajo en bicicleta. Calculó la ruta, compró luces y chaleco, y partió un domingo a modo de ensayo. Hoy demora 24 minutos y presume de ello en cada reunión.
El teleférico une el cerro con el centro en doce minutos; antes, los vecinos tardaban más de una hora por un camino de curvas. Desde las cabinas se ven los techos, las canchas y, los lunes, toda la ropa tendida del barrio.
Los nombres de las calles cuentan la historia que alguien quiso recordar. Hay generales, presidentes y batallas; faltan, en cambio, maestras, científicas y poetas. Cambiar una placa cuesta poco, pero la discusión puede durar años.
Perderse en una ciudad propia es un privilegio escaso. Bajé del bus dos paradas antes, doblé por una calle desconocida y encontré un taller de violines, una plaza con olivos y un café donde nadie tenía prisa.
`),
    geografia3: lista(`
El río Nilo cruza el este del Sahara y desemboca en el Mediterráneo formando un delta fértil. Durante milenios, sus crecidas dejaron en las orillas un barro oscuro sin el cual Egipto no habría existido.
La Antártida es el continente más frío, más seco y más ventoso. Aunque está cubierta de hielo, en su interior casi no nieva; los científicos la consideran un desierto, y varios países comparten allí bases de investigación.
Los mapas mienten un poco, por necesidad. Al aplanar una esfera, algo se deforma: en la proyección más conocida, Groenlandia parece tan grande como África, cuando en realidad cabría en ella unas catorce veces.
Chile mide más de 4.200 kilómetros de norte a sur y, en promedio, menos de 200 de ancho. En esa franja caben el desierto más árido, valles con viñas, bosques lluviosos, fiordos y glaciares que terminan en el mar.
El punto más profundo del océano está en la fosa de las Marianas, a unos 11.000 metros bajo la superficie. Si el Everest se hundiera allí, su cumbre quedaría cubierta por más de dos kilómetros de agua.
Los Países Bajos le ganaron tierras al mar con diques, canales y molinos. Cerca de una cuarta parte del país se encuentra bajo el nivel del mar, y por eso el control del agua es allí un asunto de Estado desde hace siglos.
La línea que marca el cambio de fecha cruza el Pacífico con varios quiebres, para no partir en dos a ningún país. Quien la atraviesa hacia el oeste pierde un día completo; quien regresa hacia el este vive el mismo día dos veces.
El lago Baikal, en Siberia, contiene cerca de una quinta parte del agua dulce líquida de la superficie terrestre. Es también el más profundo y uno de los más antiguos, con especies que no viven en ningún otro lugar.
Lesoto es un país rodeado por completo por otro: Sudáfrica. Todo su territorio está a más de mil metros de altura, por lo que nieva en invierno; sus habitantes usan mantas de lana con dibujos que indican celebraciones y etapas.
Las ciudades suelen nacer donde hay agua, un cruce de caminos o un puerto protegido. Después crecen por razones menos evidentes: una fábrica, una universidad, un decreto. Al mirar el plano, cada época deja su propia letra.
El monzón no es una tormenta, sino un cambio de viento según la estación. Cuando sopla desde el océano, trae la lluvia que necesita el arroz de cientos de millones de personas; si se atrasa, el mercado lo resiente de inmediato.
Medir una costa es más difícil de lo que parece: mientras más corta sea la regla, más entradas y salientes aparecen y más larga resulta. Por eso dos mapas serios pueden dar cifras distintas sin que ninguno se equivoque.
`),
    tecnologia3: lista(`
La nube no flota en ninguna parte: son edificios llenos de computadores, con guardias, ventiladores y una cuenta de luz enorme. Cada foto que subes ocupa un lugar físico, a menudo en otro país y con dos copias de respaldo.
En 1947, un equipo encontró una polilla atrapada en una computadora de Harvard y la pegó en el registro con cinta adhesiva. La palabra "bug" ya se usaba antes para hablar de fallas, pero desde entonces tuvo su mascota.
Programar es explicarle algo a quien obedece sin entender. La máquina no adivina la intención ni disculpa un paréntesis olvidado; hace, con exactitud irritante, lo que se le pidió. Por eso el error, casi siempre, es nuestro.
Un modelo de lenguaje aprende patrones a partir de enormes cantidades de texto y predice qué palabra podría seguir. El resultado puede ser brillante o falso con la misma seguridad en el tono; verificar sigue siendo tarea nuestra.
Ada Lovelace publicó en 1843 unas notas sobre la máquina analítica de Charles Babbage. En ellas describió un procedimiento de cálculo que muchos consideran el primer programa, escrito para un aparato que nunca llegó a construirse.
La migración de datos estaba prevista para el sábado a las 3:00. A las 3:20 falló un servidor; a las 3:45, el de respaldo. A las seis todo funcionaba, y el informe final decía apenas: "Sin novedades importantes".
Las contraseñas robadas se venden en listas de millones. Si repites la misma en el correo, el banco y una tienda, basta una filtración para abrirlo todo; un gestor de claves y un segundo factor evitan la mayoría de los problemas.
El teclado QWERTY nació con las máquinas de escribir del siglo XIX. Se han propuesto distribuciones más cómodas, pero cambiar los hábitos de millones de dedos resultó más difícil que inventar un mecanismo mejor.
Escribir documentación es un regalo para una persona desconocida, que muchas veces eres tú mismo seis meses después. Bastan tres cosas: qué hace el sistema, cómo se instala y qué decisión extraña se tomó, y por qué.
El teléfono reemplazó a la cámara, al reloj, a la linterna y al mapa. También ocupó, sin pedir permiso, los ratos vacíos en que antes no hacíamos nada; quizá por eso cuesta tanto recordar la última vez que nos aburrimos.
La impresora funcionó durante meses y falló el único día importante. Revisamos el cable, el papel, la tinta y la red; al final, un niño de nueve años señaló un botón rojo y preguntó si no habría que apretarlo.
Una buena interfaz perdona. Permite deshacer, avisa antes de borrar y explica el problema sin culpar a nadie. "Error 0x80" no ayuda; "no hay conexión, guardamos tu texto", en cambio, tranquiliza y dice qué hacer después.
`),
    salud3: lista(`
El sueño no es tiempo perdido. Mientras dormimos, el cerebro ordena recuerdos y el cuerpo repara tejidos; bastan unas pocas noches malas para que bajen la atención y el ánimo, aunque uno jure que está perfectamente bien.
La enfermera le tomó la presión dos veces: la primera, recién llegado; la segunda, tras cinco minutos en silencio. La diferencia fue notable. "Casi todos entran corriendo", explicó, "y el corazón todavía no se entera de que llegó".
Estar sentado muchas horas afecta la circulación, la espalda y el estado de ánimo, incluso en personas que hacen deporte. La solución no exige un gimnasio: levantarse cada media hora y caminar un par de minutos ya ayuda.
Los antibióticos combaten bacterias, no virus. Tomarlos por un resfrío no sirve y, además, favorece que aparezcan microbios resistentes; por la misma razón, conviene seguir las indicaciones y no guardar pastillas para la próxima vez.
Cuidar a un familiar enfermo también enferma, si nadie releva a quien cuida. El turno se alarga, el descanso se acorta y la culpa hace el resto. Pedir ayuda a tiempo no es abandono, sino una manera de poder continuar.
Comer sano rara vez depende de un alimento milagroso. Importa más la costumbre: verduras en casi todas las comidas, legumbres un par de veces por semana, agua en vez de bebidas y porciones que no obliguen a dormir la siesta.
Escribir a máquina durante horas tensa las manos sin que lo notemos. Suelta los dedos, abre y cierra los puños, gira las muñecas y deja caer los hombros; si aparece dolor u hormigueo, detente y consulta con un especialista.
La ansiedad exagera los riesgos y achica los recursos. Ponerla en palabras, moverse un poco y ordenar qué depende de uno ayuda a recuperar la medida; cuando dura semanas o impide vivir, lo razonable es buscar apoyo profesional.
El corazón late unas cien mil veces al día sin que se lo pidamos. Mueve toda la sangre del cuerpo en cerca de un minuto, acelera cuando subimos una escalera y, si lo entrenamos, aprende a hacer lo mismo con menos esfuerzo.
En la sala de espera había revistas de 2017, un acuario y once personas en silencio. Una niña preguntó en voz alta si los peces también estaban enfermos, y por primera vez en la mañana todos nos miramos y sonreímos.
Los primeros auxilios empiezan por la calma: mirar si el lugar es seguro, comprobar si la persona responde y llamar al número de emergencias. Un curso de cuatro horas basta para aprender maniobras que pueden salvar una vida.
Dejar de fumar suele tomar más de un intento, y eso no significa fracasar. Cada recaída enseña algo: la hora difícil, la compañía, el café. Con apoyo médico y un plan concreto, las posibilidades de lograrlo aumentan bastante.
`),
    ambiente3: lista(`
Fabricar un pantalón de mezclilla puede requerir miles de litros de agua, casi todos usados en el cultivo del algodón. Usarlo dos años más no aparece en ningún anuncio, pero ahorra más que comprar uno nuevo, por ecológico que sea.
El clima no es lo mismo que el tiempo. Una mañana helada no contradice el calentamiento del planeta, igual que un día de ganancias no salva a una empresa quebrada; lo que importa es la tendencia medida durante décadas.
El pueblo decidió restaurar su río en 2011. Quitaron escombros, plantaron sauces y convencieron a tres fábricas de tratar sus aguas. Tardaron ocho años; la prueba del éxito fue una nutria, fotografiada un martes al amanecer.
El plástico no desaparece: se rompe en trozos cada vez más pequeños. Se han encontrado partículas en la nieve de las montañas, en la sal de mesa y en el fondo del mar, lugares donde nadie recuerda haber botado un envase.
Reciclar está bien, pero ocupa el último lugar de una lista más larga: primero reducir, después reutilizar y reparar. Una botella de vidrio que se rellena veinte veces vale más que veinte botellas fundidas y vueltas a fabricar.
Las ciudades son varios grados más calurosas que el campo que las rodea, porque el asfalto y el cemento guardan el calor. Una fila de árboles, un techo claro o un patio con tierra pueden refrescar una manzana completa.
Cada año se pierde cerca de un tercio de los alimentos que se producen. Se quedan en el campo, en el transporte o al fondo del refrigerador; con ellos se desperdician también el agua, la energía y el trabajo que costaron.
La central solar ocupa 300 hectáreas en pleno desierto. De día alimenta a la ciudad vecina; de noche, las baterías cubren unas pocas horas. El desafío, dicen los ingenieros, ya no es producir energía, sino guardarla.
Mi abuelo reparaba todo: radios, paraguas, zapatos y hasta un reloj de iglesia. No hablaba de ecología; simplemente le parecía una falta de respeto botar algo que podía seguir funcionando con un tornillo y un poco de paciencia.
Los polinizadores participan en buena parte de los cultivos que comemos, desde las almendras hasta los zapallos. Para ayudarlos basta un macetero con flores nativas, un rincón sin pesticidas y un platillo con agua y piedras.
Medir la huella de una empresa obliga a mirar donde nadie mira: los viajes, los envases, los servidores, la calefacción de una bodega vacía. A menudo, el mayor ahorro aparece en un gasto que todos creían inevitable.
El glaciar retrocede unos treinta metros al año, y el guía lo sabe porque cada temporada debe correr el sendero. En la cabaña hay fotos de 1950: donde ahora hay un lago gris, antes el hielo llegaba hasta la puerta.
`),
    negocios3: lista(`
El plan de negocios tenía cuarenta páginas y se volvió inútil en la segunda semana. Lo que sirvió fue una hoja con tres preguntas: ¿quién paga?, ¿por qué nos elige? y ¿cuánto dinero nos queda si este mes no vendemos nada?
Una empresa puede tener ganancias en el papel y quebrar por falta de caja. Vende hoy, cobra a noventa días y paga los sueldos el viernes; en ese intervalo, silencioso y aburrido, se hunden más proyectos que por malas ideas.
Rosa empezó vendiendo queques en la oficina, a $1.500 cada uno. Dos años después dirige un taller con nueve personas, tres hornos y un problema nuevo: ya no tiene tiempo para hornear, que era lo único que quería hacer.
Negociar bien no consiste en ganarle al otro, sino en descubrir qué valora cada parte. El proveedor necesitaba pagos seguros; nosotros, mejores precios. Firmamos por dos años, y ambos salimos convencidos de haber hecho el mejor trato.
El cliente siempre tiene una razón, aunque no siempre tenga la razón. Escucharlo permite distinguir el capricho de la falla; de diez reclamos por la entrega, ocho señalaban la misma calle, el mismo horario y el mismo camión.
La reunión ideal tiene un objetivo, una hora de término y pocas sillas. Si puede resolverse con un mensaje, que sea un mensaje; si necesita debate, que alguien anote los acuerdos, los responsables y las fechas antes de levantarse.
Contratar rápido suele salir caro. Tras dos errores seguidos, la gerenta cambió el proceso: una conversación breve, una prueba pagada de un día y una llamada a antiguos compañeros. Demora más, pero casi nadie se ha ido.
El precio comunica tanto como el producto. Cuando la tienda bajó sus carteras a la mitad, las ventas cayeron, porque el público sospechó de la calidad; las subieron otra vez, mejoraron la etiqueta y se agotaron en un mes.
La bodega guardaba 640 cajas de un modelo que nadie pedía. En lugar de rematarlas, las regalaron con cada compra grande; se liberó el espacio, aumentaron los pedidos y, por ironía, varios clientes quisieron comprar más.
Crecer no es obligatorio. Hay negocios que deciden quedarse en un local, con sus doce mesas y su lista de espera, porque sus dueños saben cuánto necesitan ganar y también cuánto quieren llegar a cenar con sus hijos.
El informe trimestral mostraba un alza del 7 %, pero la letra chica contaba otra historia: un solo cliente explicaba casi todo el aumento. Si se marchaba, no habría crecimiento, sino un agujero del tamaño del edificio.
Los primeros diez clientes enseñan más que cualquier encuesta. Usan el producto de maneras imprevistas, preguntan lo que nadie escribió en el manual y, si se los trata bien, les cuentan a otros diez. Conviene llamarlos por su nombre.
`),
    arte3: lista(`
La Gioconda no siempre fue tan famosa. En 1911 un empleado la sacó del Louvre escondida bajo la ropa, y el robo llenó los diarios de medio mundo; durante dos años, miles de personas hicieron fila para mirar el espacio vacío.
Beethoven estrenó su Novena Sinfonía en 1824, cuando ya estaba casi completamente sordo. Se cuenta que, al terminar, siguió marcando el compás, y que una cantante debió girarlo hacia el público para que viera los aplausos.
El montaje es el arte invisible del cine. Un rostro serio, seguido de un plato de sopa, parece tener hambre; el mismo rostro, seguido de un ataúd, parece triste. El actor no cambió nada: la emoción la pusimos nosotros.
Restaurar una pintura es discutir con el tiempo. La especialista avanza un centímetro por día, con un hisopo y una lupa, y se detiene ante cada mancha: ¿es suciedad, es un arreglo antiguo o es una decisión del pintor?
Violeta Parra recorrió los campos de Chile con una grabadora y un cuaderno, rescatando canciones que solo vivían en la memoria de los mayores. También bordó, pintó y expuso sus arpilleras en el Louvre, en 1964.
El ensayo empezó a las diez y a medianoche seguían en la misma escena. "Otra vez", decía la directora, sin levantar la voz. A la vigésima, algo se acomodó; nadie supo explicar qué, pero todos dejaron de mirar el reloj.
La fotografía nació lenta. Los primeros retratos exigían permanecer inmóvil durante varios segundos, y a menudo se usaba un soporte para la cabeza; por eso los antepasados parecen tan severos, cuando quizá solo estaban incómodos.
Escuchar un disco completo se ha vuelto un acto de rebeldía. Las canciones estaban ordenadas por alguna razón: una abría la puerta, otra bajaba las luces y la última, casi siempre la mejor, premiaba a quien había llegado hasta ahí.
El graffiti apareció durante la noche en el muro del banco. El dueño quiso borrarlo; los vecinos juntaron firmas para conservarlo. Hoy figura en las guías de turismo, y el banco, con cierto descaro, lo usa en su publicidad.
En la danza, el silencio también se ensaya. La bailarina corre, gira y de pronto se queda quieta; durante tres segundos no ocurre nada, y es entonces cuando el público, sin darse cuenta, deja también de respirar.
El poeta corregía durante años. Quitaba un adjetivo por la mañana, lo reponía por la tarde y dormía mal en medio de la duda. Cuando le preguntaron cuándo se termina un poema, contestó: "Nunca; uno simplemente lo abandona".
Los muralistas mexicanos llevaron la pintura a los edificios públicos para que la viera quien nunca entraba a un museo. Rivera, Orozco y Siqueiros discrepaban en casi todo, salvo en que una pared grande podía contar una historia.
`),
    dinero3: lista(`
El interés compuesto trabaja de noche y los feriados. Si ahorras $100.000 al 5 % anual, al cabo de diez años tendrás cerca de $163.000 sin hacer nada; en una deuda ocurre lo mismo, pero la que crece es la cuenta que debes pagar.
La inflación es un ladrón discreto: no se lleva los billetes, sino lo que pueden comprar. Quien guarda sus ahorros bajo el colchón conserva la cifra intacta y pierde, año tras año, un pedazo de su valor.
Un presupuesto no sirve para prohibirse cosas, sino para decidir antes y no después. El nuestro cabe en una hoja: lo fijo, lo variable, el ahorro y una línea llamada "gustos", que es la única que nadie quiere revisar.
Las tiendas estudian cada detalle: el pan al fondo, los dulces junto a la caja, los precios terminados en 990. Entrar con una lista, sin hambre y con poco tiempo es la forma más sencilla de equilibrar la partida.
La libreta de ahorro de mi abuelo registra depósitos muy pequeños entre 1961 y 1983, todos escritos con la misma letra. No falta ningún mes. Con esa constancia, y no con un golpe de suerte, terminó pagando su casa.
Diversificar significa no apostar todo a una sola carta. Las acciones suben y bajan, los bonos rinden menos y el efectivo pierde valor; combinarlos no elimina el riesgo, pero evita que una mala noticia arruine el plan completo.
El vendedor habló de una oportunidad única, de cupos limitados y de una ganancia del 20 % mensual. Mi tía lo escuchó hasta el final, sonrió y le preguntó por qué, si era tan bueno, no lo compraba todo él.
Dividir la cuenta entre ocho personas pone a prueba cualquier amistad. Uno no tomó vino, otra pidió dos postres y alguien se fue temprano sin pagar; al final, el más paciente saca la calculadora y el más generoso, la tarjeta.
La moneda de metal apareció hace más de 2.500 años en el reino de Lidia, en la actual Turquía. Antes se pagaba con sal, conchas, ganado o cacao; en todos los casos, lo que valía no era el objeto, sino el acuerdo.
Comprar usado exige paciencia y buen ojo. La mesa tenía una pata floja y cuatro capas de pintura; costó $15.000 y dos sábados de lija, y debajo apareció una madera que hoy todos suponen carísima.
Hablar de sueldos sigue siendo un tabú en muchas oficinas. El silencio, sin embargo, casi nunca beneficia a quien gana menos: cuando dos compañeras compararon sus liquidaciones, descubrieron una diferencia que nadie supo justificar.
Una suscripción de $4.990 parece inofensiva. Seis de ellas, olvidadas durante un año, suman casi $360.000. Revisamos la cuenta un domingo, cancelamos cuatro servicios y ninguno de nosotros ha notado todavía su ausencia.
`),
    juegos3: lista(`
El ajedrez conserva historias en cada pieza. Nació en India, viajó a Persia y llegó a Europa con los árabes; por el camino, el consejero del rey se transformó en reina, y con el tiempo pasó a ser la figura más poderosa.
El jefe final tenía tres formas, y la segunda era injusta. Probamos con espada, con arco y con insultos; a las dos de la mañana, mi prima dejó el control, observó en silencio y dijo: "Siempre ataca después de reírse".
Coleccionar es una forma de contar el tiempo. Mi vecino guarda boletos de bus de 34 países, ordenados por color, y puede decir qué día llovía al comprar cada uno; el valor, asegura, no está en el papel.
Los videojuegos mueven más dinero que el cine, pero muchos de los más queridos los hizo un grupo minúsculo. A veces basta una sola persona, cinco años de trabajo y una idea clara: cultivar un huerto y conversar con los vecinos.
El bordado exige una atención que tranquiliza. Se cuenta, se cruza el hilo, se vuelve a contar; el teléfono suena lejos y las preocupaciones pierden fuerza. Si algo sale mal, se deshace la hilera y nadie se entera.
La primera regla del juego de mesa familiar es que nadie explica todas las reglas. La omisión se descubre a mitad de la partida, casi siempre cuando beneficia al dueño de casa, y el debate dura más que el propio juego.
Para armar un rompecabezas de dos mil piezas se empieza por los bordes, se separan los colores y se acepta que el cielo será una pesadilla. La mesa del comedor quedó ocupada once días; comimos en la cocina, sin quejarnos.
El go se juega con piedras negras y blancas sobre una cuadrícula de 19 por 19 líneas. Sus reglas caben en una página, pero tiene más posiciones posibles que átomos el universo visible; en 2016, un programa venció al campeón Lee Sedol.
Observar aves es un pasatiempo de paciencia y de madrugadas. Hacen falta binoculares, silencio y una libreta; tras cuatro horas de frío, un pájaro diminuto se posa en la rama correcta, y de pronto todo el grupo contiene el aliento.
El torneo del barrio reunió a 64 jugadores, desde un niño de ocho años hasta una jubilada de 79. La final fue entre ellos dos. Ella ganó por poco, le estrechó la mano y le regaló su viejo libro de aperturas.
Perder en línea contra un desconocido enseña humildad. No sabes si es un campeón o un niño que hace trampa mientras merienda; solo ves su apodo, sus reflejos imposibles y un mensaje final: "Buena partida, ¿otra?".
La radioafición todavía reúne a miles de personas que se saludan de un continente a otro sin internet. Con una antena en el techo y un código propio, conversan sobre el clima, los equipos y la calidad de la señal.
`),
    mitos3: lista(`
Orfeo bajó al mundo de los muertos para rescatar a Eurídice, y su música conmovió incluso a Hades. Podía llevársela con una sola condición: no mirar atrás. A pocos pasos de la salida dudó, giró la cabeza y la perdió para siempre.
En Chiloé cuentan que la Pincoya baila en la orilla antes de la pesca. Si danza mirando al mar, las redes volverán llenas; si mira hacia los cerros, habrá escasez. Los pescadores, por si acaso, observan primero la playa.
Anansi, la araña de los relatos de África occidental, quería ser dueña de todas las historias del mundo. El dios del cielo le puso pruebas imposibles, y ella las superó con astucia; desde entonces, cada cuento le pertenece un poco.
Odiseo tardó diez años en volver de Troya a su isla. Venció a un cíclope, resistió el canto de las sirenas y perdió a todos sus hombres; al llegar, disfrazado de mendigo, solo lo reconoció de inmediato su viejo perro.
Los mayas relatan en el Popol Vuh que los dioses hicieron varios intentos antes de crear a la humanidad. Las figuras de barro se deshacían y las de madera no tenían alma; al fin usaron maíz, y aquellos seres supieron agradecer.
Según la mitología nórdica, Odín entregó un ojo a cambio de beber en el pozo de la sabiduría. Dos cuervos, Pensamiento y Memoria, recorren el mundo cada día y al atardecer le cuentan al oído todo lo que vieron.
La leyenda de El Dorado empezó con un rito verdadero: un cacique muisca cubierto de polvo de oro que se bañaba en una laguna. El relato creció de boca en boca, hasta que muchos murieron buscando una ciudad que nunca existió.
Los vampiros de las aldeas europeas no vestían capa ni eran elegantes. Eran vecinos hinchados y rojizos, culpables de cualquier peste; fue la literatura del siglo XIX la que les dio un castillo, modales y una mirada irresistible.
Amaterasu, diosa japonesa del sol, se encerró ofendida en una cueva y dejó el mundo a oscuras. Los demás dioses organizaron una fiesta en la entrada; las risas despertaron su curiosidad, se asomó y así volvió la luz.
Todos en el pueblo conocen a alguien que vio al jinete sin cabeza, pero nadie lo ha visto personalmente. Es un primo, un cuñado, un camionero de paso. La leyenda vive justo ahí, en la distancia segura del "me contaron".
Prometeo robó el fuego a los dioses y lo entregó a los humanos. Como castigo, Zeus lo encadenó a una montaña, donde un águila le devoraba el hígado cada día; por la noche le volvía a crecer, y así durante siglos.
El Minotauro era mitad hombre y mitad toro, y vivía en el centro de un laberinto construido por Dédalo. El arquitecto lo hizo tan intrincado que, según el mito, él mismo estuvo a punto de no encontrar la salida.
`),
    tramites3: lista(`
La carta decía: "Estimado señor: su solicitud fue rechazada por no adjuntar el formulario 14-B". El formulario 14-B, según averiguó más tarde, se obtenía presentando la misma solicitud, debidamente aprobada y con dos copias.
Un contrato no necesita palabras difíciles para ser válido. Debe decir quiénes se obligan, a qué, en qué plazo y qué ocurre si alguien no cumple; todo lo que no se entiende al leerlo en voz alta conviene preguntarlo antes de firmar.
La oficina atiende de 8:30 a 14:00, pero la fila empieza a las siete. Hay un sistema de números, otro de reservas y un tercero, no escrito, administrado por una señora de abrigo azul que recuerda quién llegó antes que quién.
La presunción de inocencia significa que nadie tiene que demostrar que no hizo algo: es la acusación la que debe probarlo. Parece un detalle técnico, pero separa a un tribunal de un rumor bien organizado.
Para inscribir la propiedad se requieren la escritura, el certificado de dominio vigente y el pago del impuesto. El plazo es de treinta días hábiles, es decir, sin contar domingos ni feriados; más vale anotarlo en el calendario.
El juez escuchó a los dos hermanos durante una hora. Luego propuso que uno dividiera los bienes en dos partes y que el otro eligiera primero. Nunca un reparto se hizo con tanta exactitud ni con tan pocos abogados.
Toda ley envejece. Algunas se modifican, otras se derogan y unas pocas sobreviven por olvido: todavía existen ordenanzas que regulan el paso de carretas, aunque la última carreta del pueblo adorne hoy la entrada de un restaurante.
El trámite completo puede hacerse por internet, salvo la firma, el timbre y la foto. En la práctica, la señora Muñoz imprimió nueve hojas, viajó 40 kilómetros y descubrió que el sistema estaba caído "hasta nuevo aviso".
Antes de aceptar una herencia hay que revisar también las deudas. Los bienes atraen a parientes de todas partes; las obligaciones, en cambio, vuelven a las familias pequeñas. En muchos países existe la opción de limitar la responsabilidad.
El reglamento del edificio tiene 58 artículos, y el más discutido es el número 31: "Se permiten mascotas silenciosas". El loro del cuarto piso, según su dueña, cumple la norma, porque solo habla cuando alguien le pregunta.
Los datos personales no son del organismo que los guarda, sino de cada persona. Por eso puedes pedir que te los muestren, que los corrijan y, en ciertos casos, que los eliminen; la solicitud se hace por escrito y con plazos definidos.
La intérprete del tribunal traduce cada palabra, incluidas las dudas y los silencios. No resume ni embellece: si el testigo dice "creo que sí", ella repite "creo que sí", porque en esas tres palabras puede caber un veredicto.
`),
    chile3: lista(`
En la pampa del norte quedan más de cien oficinas salitreras abandonadas. En Humberstone todavía se ven el teatro, la pulpería y una piscina de fierro; el viento abre y cierra las puertas, como si el turno estuviera por empezar.
La minga chilota reúne a los vecinos para trasladar una casa completa, tirada por bueyes y a veces flotando sobre el mar. Nadie cobra: el dueño agradece con comida, chicha y música, y queda comprometido para la próxima.
El 22 de mayo de 1960, Valdivia sufrió el terremoto más fuerte que se haya registrado, de magnitud 9,5. El maremoto cruzó el Pacífico y llegó a Japón; hoy, los edificios del país se construyen pensando en aquel día.
Santiago tiene los Andes de telón de fondo, pero no siempre se ven. Después de la lluvia el aire se limpia, aparece la cordillera nevada y la gente se detiene en los puentes a tomar la misma foto que tomó el año pasado.
La Fiesta de La Tirana llena de color un pequeño pueblo del desierto cada julio. Miles de bailarines, con máscaras y trajes bordados, danzan día y noche al ritmo de bombos y bronces en honor a la Virgen del Carmen.
El chileno habla rápido, se come las eses y agrega "po" al final de casi todo. Un extranjero necesita semanas para entender que "altiro" significa ahora, "ahorita" quizá más tarde y "yapo" puede ser permiso, reclamo o despedida.
En Isla Negra, Neruda juntó mascarones de proa, botellas de colores, caracolas y un caballo de tamaño natural. La casa parece un barco varado en las rocas; desde su cama, el poeta miraba el oleaje como un capitán jubilado.
La Carretera Austral avanza más de 1.200 kilómetros entre bosques, fiordos y ventisqueros. Hay tramos en que el pavimento termina, el camino se corta y solo queda esperar una barcaza, con un mate en la mano y sin señal.
La vendimia comienza en marzo en los valles del centro. De día se cosecha, de tarde se pisa la uva en las plazas y de noche se elige a la reina; el carmenere, que en Europa se creía extinguido, fue reconocido aquí en 1994.
Los "changos" pescaban en la costa del desierto sobre balsas hechas con cuero de lobo marino inflado. Durante mucho tiempo se los dio por desaparecidos; en 2020, una ley reconoció como pueblo a sus descendientes.
Un asado chileno se anuncia para las dos y se come a las cuatro. Mientras el carbón se enciende circulan los choripanes, alguien opina sobre el fuego y otro corta tomates; nadie se apura, porque la espera es la fiesta.
Puerto Williams, al sur del canal Beagle, es una de las ciudades más australes del mundo. En diciembre casi no oscurece y en junio el sol apenas se asoma; sus cerca de dos mil habitantes conocen de memoria todos los tonos del gris.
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
