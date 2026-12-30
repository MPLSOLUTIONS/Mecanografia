{
  const { NIVELES, generar } = Niveles;
  const $ = id => document.getElementById(id);
  const crea = (etiqueta, clase, texto) => {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto !== undefined) e.textContent = texto;
    return e;
  };
  const almacen = () => localStorage;
  const datos = Avances.cargar(almacen);
  const entrada = $('entrada');

  let nivel, ej, letras = [], reloj, tildePulsada = false, mayusFijas = false, resultadoEn = 0;

  function guardar() {
    if (!Avances.guardar(almacen, datos))
      $('aviso-guardado').textContent = 'Este navegador no permite guardar datos: tus avances se perderán al cerrar la página.';
  }

  // ---------- Teclado ----------
  const muda = (texto, u, id, dedo) => {
    const t = crea('span', 'tecla muda', texto);
    t.style.setProperty('--u', u);
    if (id) { t.dataset.id = id; t.dataset.dedo = dedo; }
    return t;
  };
  function dibujarTeclado() {
    const equipo = Teclado.EQUIPOS[datos.equipo];
    const filas = Teclado.DISTRIBUCIONES[datos.teclado].filas.map((teclas, f) => {
      const fila = crea('div', 'fila');
      const hechas = teclas.map(([normal, alta], k) => {
        const letra = normal.toUpperCase() === alta;
        const t = crea('div', 'tecla', letra ? alta : normal);
        if (!letra) t.append(crea('small', '', alta));
        if (normal === 'f' || normal === 'j') t.classList.add('guia');
        t.dataset.id = f + '-' + k;
        t.dataset.dedo = Teclado.DEDOS[f][k];
        return t;
      });
      const [antes, despues] = [
        [null, muda(equipo.borrar, 2)],
        [muda(equipo.tab, 1.5), muda(equipo.intro, 1.5)],
        [muda(equipo.bloq, 1.75), muda('', 1.25)],
        [muda(equipo.mayus, 1.6, 'mayus-izq', 0), muda(equipo.mayus, 2.4, 'mayus-der', 7)]
      ][f];
      fila.append(...[antes, ...hechas, despues].filter(Boolean));
      return fila;
    });
    const ultima = crea('div', 'fila');
    ultima.append(...equipo.izquierda.map(t => muda(...t)), muda('Espacio', equipo.espacio, 'espacio', 'pulgar'), ...equipo.derecha.map(t => muda(...t)));
    $('teclado').classList.toggle('mac', datos.equipo === 'mac');
    $('teclado').replaceChildren(...filas, ultima);
  }

  // Manos vistas desde arriba: la derecha es el reflejo de la izquierda.
  function dibujarMano(id, dedos, reflejo) {
    const dedo = (n, x, y, alto, giro) => `<rect data-dedo="${n}" x="${x}" y="${y}" width="17" height="${alto}" rx="8.5" transform="rotate(${giro} ${x + 8} 90)"/>`;
    const formas = '<path d="M22 74C20 96 24 106 32 113Q54 124 74 113C84 105 90 92 90 74Q56 60 22 74Z"/>'
      + dedo(dedos[0], 19, 40, 50, -13) + dedo(dedos[1], 35, 18, 72, -5) + dedo(dedos[2], 53, 9, 80, 1) + dedo(dedos[3], 71, 18, 70, 8)
      + '<rect data-dedo="pulgar" x="72" y="50" width="18" height="56" rx="9" transform="rotate(46 81 98)"/>';
    // El contorno va debajo de los rellenos para que dedos y palma se vean como una sola mano.
    $(id).innerHTML = `<g${reflejo ? ' transform="matrix(-1 0 0 1 130 0)"' : ''}><g class="contorno">${formas}</g>${formas}</g>`;
  }

  function marcarTecla() {
    for (const t of $('practica').querySelectorAll('.toca')) t.classList.remove('toca');
    if (ej.terminado) { $('pista').textContent = ''; return; }
    const c = ej.letras[ej.pos];
    const pasos = Teclado.pulsaciones(datos.teclado, c);
    const paso = pasos[tildePulsada && pasos.length > 1 ? 1 : 0];
    if (!paso) { $('pista').textContent = ''; return; }
    const enciende = id => $('teclado').querySelector(`[data-id="${id}"]`)?.classList.add('toca');
    enciende(paso.id);
    if (paso.mayus) enciende(paso.dedo < 4 ? 'mayus-der' : 'mayus-izq');
    const dedos = [paso.dedo ?? 'pulgar'];
    if (paso.mayus) dedos.push(paso.dedo < 4 ? 7 : 0);
    for (const d of dedos) for (const r of document.querySelectorAll(`.mano [data-dedo="${d}"]`)) r.classList.add('toca');

    let texto;
    if (paso.dedo === null) texto = 'Espacio, con cualquiera de los pulgares';
    else {
      const visible = paso.etiqueta.toUpperCase();
      texto = (paso.mayus ? (datos.equipo === 'mac' ? 'Mayús (⇧) + ' : 'Mayús + ') : '') + `${visible}, con el ${Teclado.NOMBRES_DEDOS[paso.dedo]}`;
      if (pasos.length > 1) texto = tildePulsada ? 'Ahora ' + texto : `Para «${c}», primero ` + texto;
    }
    $('pista').textContent = mayusFijas ? 'Bloq Mayús está activado. Desactívalo para seguir.' : texto;
  }

  // ---------- Ejercicio ----------
  const color = p => 'nota ' + (p < 80 ? 'baja' : p < 90 ? 'media' : p < 100 ? 'buena' : 'perfecta');

  function pintar(i) {
    const e = letras[i];
    if (!e) return;
    const clases = [i < ej.pos ? 'bien' : i === ej.pos ? 'ahora' : ''];
    if (ej.malas.has(i)) clases.push('falla');
    e.className = clases.join(' ').trim();
  }

  function medidores() {
    const m = ej.medir(performance.now());
    $('vivo-ppm').textContent = m.ppm;
    $('vivo-precision').textContent = m.precision + ' %';
    $('vivo-precision').className = color(m.precision);
    $('vivo-completado').textContent = m.completado + ' %';
    // Mientras se escribe solo indica el avance; el color llega al terminar.
    $('vivo-completado').className = ej.terminado ? color(m.completado) : '';
  }

  function estado() {
    $('estado').textContent = document.activeElement === entrada
      ? (ej.malas.has(ej.pos - 1) ? 'Pulsa Borrar para corregir la letra en rojo.' : ej.empezado ? 'Si quieres rehacerlo, pulsa Esc o Repetir ejercicio.' : 'Escribe para empezar. Si te equivocas, pulsa Borrar para corregir.')
      : 'Haz clic en la hoja para escribir.';
  }

  function empezar(i, enfocar, texto = generar(i)) {
    nivel = i;
    datos.actual = NIVELES[i].id;
    guardar();
    clearInterval(reloj);
    ej = Motor.crear(texto);
    tildePulsada = false;
    vaciarEntrada();
    const n = NIVELES[i];
    $('nivel-nombre').textContent = `Nivel ${i + 1}: ${n.nombre}`;
    $('nivel-meta').textContent = `Meta: ${n.precision} % de precisión y ${n.ppm} ppm`;

    // Cada palabra va en un bloque para que no se corte al final de la línea.
    letras = [];
    const trozos = [];
    let palabra = crea('span', 'palabra');
    for (const c of ej.letras) {
      const e = crea('i', '', c);
      letras.push(e);
      if (c === ' ') { trozos.push(palabra, e); palabra = crea('span', 'palabra'); } else palabra.append(e);
    }
    $('texto').replaceChildren(...trozos, palabra);
    $('ejercicio').hidden = false;
    $('resultado').hidden = true;
    pintar(0);
    medidores();
    marcarTecla();
    dibujarNiveles();
    if (enfocar) { location.hash = 'practicar'; mostrar(true); }
    estado();
  }

  // Vuelve al principio con el mismo texto; el intento a medias no se guarda.
  const rehacer = () => empezar(nivel, true, ej.letras.join(''));

  function recibir(c) {
    if (ej.terminado) return;
    if (c === '\n') return;
    const primera = !ej.empezado;
    const i = ej.pos;
    Sonido.tecla(ej.escribir(c, performance.now()), datos.sonido);
    tildePulsada = false;
    if (primera) { reloj = setInterval(medidores, 500); }
    actualizar(i);
    if (ej.terminado) terminar();
  }

  function retroceder() {
    const i = ej.pos;
    ej.borrar(performance.now());
    tildePulsada = false;
    actualizar(i);
  }

  function actualizar(antes) {
    pintar(antes);
    pintar(ej.pos);
    medidores();
    marcarTecla();
    estado();
  }

  function terminar() {
    clearInterval(reloj);
    const n = NIVELES[nivel];
    const r = ej.medir(performance.now());
    const ok = Motor.supera(n, r);
    const antes = datos.niveles[n.id];
    const record = antes && r.ppm > antes.ppm;
    const errores = ej.porLetra();
    Avances.registrar(datos, n, r, ok, Date.now(), errores, ej.porPar());
    guardar();

    const ultimo = nivel === NIVELES.length - 1;
    $('res-titulo').textContent = ok ? (ultimo ? '¡Completaste el último nivel!' : '¡Nivel superado!') : 'Todavía no, inténtalo otra vez';
    $('res-datos').replaceChildren(...[
      ['Velocidad', r.ppm + ' ppm'], ['Precisión', r.precision + ' %'], ['Completado', r.completado + ' %'], ['Tiempo', duracion(r.segundos)]
    ].map(dato));
    $('res-datos').children[1].querySelector('dd').className = color(r.precision);
    $('res-datos').children[2].querySelector('dd').className = color(r.completado);
    dibujarErrores('errores-sesion', errores);
    const falta = [r.precision < n.precision && `${n.precision} % de precisión`, r.ppm < n.ppm && `${n.ppm} ppm`].filter(Boolean);
    $('res-detalle').textContent = ok
      ? (record ? 'Es tu mejor velocidad en este nivel.' : '')
      : `Para superarlo te falta llegar a ${falta.join(' y a ')}.`;
    const avanza = ok && !ultimo;
    $('seguir').hidden = ultimo;
    $('seguir').textContent = `Ir al nivel ${nivel + 2}`;
    $('seguir').classList.toggle('principal', avanza);
    $('repetir').classList.toggle('principal', !avanza);
    $('ejercicio').hidden = true;
    $('resultado').hidden = false;
    // El foco va al título: así una tecla de más no pulsa un botón. Intro continúa.
    resultadoEn = performance.now();
    $('res-titulo').focus({ preventScroll: true });
    $('pista').textContent = avanza ? 'Pulsa Intro para seguir' : 'Pulsa Intro para repetir';
    dibujarNiveles();
    dibujarAvances();
  }

  // ---------- Entrada de texto ----------
  // Las tildes llegan de forma distinta según el sistema: en algunos como composición
  // («´» y luego «á»), en otros ya compuestas. `leido` evita contar dos veces lo compuesto.
  let leido = '';
  function vaciarEntrada() { entrada.value = ''; leido = ''; }
  function leer(final) {
    const v = entrada.value.normalize('NFC');
    const nuevo = v.startsWith(leido) ? v.slice(leido.length) : '';
    // shortcut: en teclados de celular solo se puede borrar dentro de la palabra en curso; ampliar si se practica en celular
    if (leido.startsWith(v)) for (let k = v.length; k < leido.length; k++) retroceder();
    if (!final && /[´`¨^~]$/.test(v)) return; // tilde a la espera de su letra
    leido = v;
    if (final) vaciarEntrada();
    for (const c of nuevo) recibir(c);
  }
  entrada.addEventListener('input', e => leer(!e.isComposing));
  entrada.addEventListener('compositionend', () => leer(true));
  entrada.addEventListener('paste', e => e.preventDefault());
  entrada.addEventListener('drop', e => e.preventDefault());
  entrada.addEventListener('focus', estado);
  entrada.addEventListener('blur', estado);
  entrada.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); rehacer(); return; }
    if (e.repeat && e.key.length === 1) { e.preventDefault(); return; }
    if (e.key === 'Backspace' && !e.isComposing) { e.preventDefault(); retroceder(); return; }
    if (e.key === 'Dead') { tildePulsada = true; marcarTecla(); }
  });
  document.addEventListener('keydown', e => {
    const fijas = !!e.getModifierState?.('CapsLock');
    if (fijas !== mayusFijas && !ej.terminado) { mayusFijas = fijas; marcarTecla(); }
    if (ej.terminado) {
      if (e.key === 'Enter' && !e.repeat && document.activeElement === $('res-titulo') && performance.now() - resultadoEn > 400) {
        e.preventDefault();
        $('resultado').querySelector('.principal').click();
      }
      return;
    }
    if (!$('practica').hidden && document.activeElement === document.body && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === 'Dead') && scrollY < 200)
      entrada.focus({ preventScroll: true });
  });
  $('seguir').onclick = () => empezar(nivel + 1, true);
  $('rehacer').onclick = rehacer;
  $('repetir').onclick = () => empezar(nivel, true);

  // ---------- Niveles ----------
  function dibujarNiveles() {
    // Al redibujar siguen abiertas las etapas que ya lo estaban, más la del nivel en práctica.
    const abiertas = new Set([...$('lista').querySelectorAll('details[open]')].map(d => d.dataset.etapa));
    const etapas = [];
    NIVELES.forEach((n, i) => {
      if (n.etapa) etapas.push({ nombre: n.etapa, niveles: crea('ol'), total: 0, superados: 0, actual: false });
      const etapa = etapas.at(-1);
      const mejor = datos.niveles[n.id];
      const b = crea('button');
      if (i === nivel) b.setAttribute('aria-current', 'true');
      const medio = crea('span');
      medio.append(crea('b', '', n.nombre), crea('small', '', `${n.muestra || [...n.nuevas].join(' ')} · ${n.precision} % y ${n.ppm} ppm`));
      const marca = crea('span', 'marca');
      marca.append(crea('strong', '', mejor?.superado ? 'Superado' : i === nivel ? 'En práctica' : ''));
      if (mejor) marca.append(`Mejor: ${mejor.ppm} ppm`);
      b.append(crea('span', 'num', i + 1), medio, marca);
      b.onclick = () => empezar(i, true);
      const li = crea('li');
      li.append(b);
      etapa.niveles.append(li);
      etapa.total++;
      if (mejor?.superado) etapa.superados++;
      if (i === nivel) etapa.actual = true;
    });
    $('lista').replaceChildren(...etapas.map(e => {
      const d = crea('details'), titulo = crea('summary');
      d.dataset.etapa = e.nombre;
      d.open = e.actual || abiertas.has(e.nombre);
      titulo.append(crea('h2', '', e.nombre), crea('span', '', `${e.superados} de ${e.total} superados`));
      d.append(titulo, e.niveles);
      return d;
    }));
  }

  // ---------- Avances ----------
  function duracion(s) {
    s = Math.round(s);
    if (s < 60) return s + ' s';
    if (s < 3600) return `${Math.floor(s / 60)} min ${s % 60} s`;
    return `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min`;
  }
  function dato([nombre, valor]) {
    const d = crea('div');
    d.append(crea('dt', '', nombre), crea('dd', '', valor));
    return d;
  }
  const nombreNivel = id => {
    const i = NIVELES.findIndex(n => n.id === id);
    return i < 0 ? 'Nivel anterior' : `${i + 1}. ${NIVELES[i].nombre}`;
  };
  const fechaCorta = f => new Date(f).toLocaleDateString('es', { day: 'numeric', month: 'short' });

  // Con `max` es la tabla general, que va por porcentaje de acierto.
  function dibujarErrores(id, letras, max) {
    const peores = Avances.peores(letras, !!max).slice(0, max);
    if (!peores.length) { $(id).replaceChildren(crea('caption', '', 'Sin errores')); return; }
    $(id).innerHTML = '<thead><tr><th>Letra</th><th>Errores</th><th>Veces que apareció</th><th>Aciertos</th></tr></thead><tbody></tbody>';
    $(id).tBodies[0].append(...peores.map(([c, [veces, mal]]) => {
      const aciertos = Math.floor(100 * (veces - mal) / veces);
      const tr = crea('tr');
      tr.append(crea('td', '', c === ' ' ? 'espacio' : c), crea('td', '', mal), crea('td', '', veces), crea('td'));
      tr.lastChild.append(max && Avances.pocosDatos(veces) ? 'pocos datos' : crea('span', color(aciertos), aciertos + ' %'));
      return tr;
    }));
  }

  function dibujarAvances() {
    const h = datos.historial;
    dibujarErrores('errores-general', datos.letras, 10);
    dibujarErrores('errores-avances', datos.letras, 10);
    $('sin-datos').hidden = h.length > 0;
    $('con-datos').hidden = !h.length;
    if (!h.length) return;
    const ultimos = h.slice(-10);
    $('cifras').replaceChildren(...[
      ['Mejor velocidad', datos.mejor + ' ppm'],
      ['Precisión media', Math.round(ultimos.reduce((s, x) => s + x.precision, 0) / ultimos.length) + ' %'],
      ['Tiempo de práctica', duracion(datos.segundos)],
      ['Ejercicios', datos.ejercicios]
    ].map(dato));
    $('recientes').replaceChildren(...h.slice(-8).reverse().map(x => {
      const tr = crea('tr');
      tr.append(...[fechaCorta(x.fecha), nombreNivel(x.nivel), x.ppm].map(v => crea('td', '', v)));
      for (const p of [x.precision, x.completado]) {
        const td = crea('td');
        td.append(p === undefined ? '–' : crea('span', color(p), p + ' %'));
        tr.append(td);
      }
      return tr;
    }));
    dibujarGraficos();
  }

  function confirmar(titulo, texto, boton, accion) {
    $('confirmar-titulo').textContent = titulo;
    $('confirmar-texto').textContent = texto;
    $('confirmar-si').textContent = boton;
    $('confirmar-si').onclick = () => { $('confirmar').close(); accion(); };
    $('confirmar').showModal();
  }
  $('confirmar-no').onclick = () => $('confirmar').close();
  $('borrar').onclick = () => confirmar('¿Borrar los indicadores?',
    'Se borran los errores por letra, el historial, la mejor velocidad y el tiempo de práctica. Tus niveles superados se conservan. No se puede deshacer; si quieres guardar la historia, descarga antes una copia.',
    'Borrar', () => {
      Avances.borrarIndicadores(datos);
      guardar();
      dibujarAvances();
    });

  // ---------- Copia de respaldo ----------
  $('descargar').onclick = () => {
    const a = crea('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(datos)], { type: 'application/json' }));
    a.download = `mecanografia-${new Date().toLocaleDateString('sv')}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $('recuperar').onclick = () => $('archivo').click();
  $('archivo').onchange = async () => {
    const texto = await $('archivo').files[0]?.text();
    $('archivo').value = '';
    if (texto === undefined) return;
    const copia = Avances.leerCopia(texto);
    $('aviso-copia').textContent = copia ? '' : 'Ese archivo no es una copia de tus avances. No se cambió nada.';
    if (copia) confirmar('¿Recuperar esta copia?',
      `La copia tiene ${copia.ejercicios} ejercicios y reemplaza todos tus avances actuales, que tienen ${datos.ejercicios}.`,
      'Recuperar', () => {
        Object.assign(datos, copia);
        iniciar();
        $('aviso-copia').textContent = 'Copia recuperada.';
      });
  };

  // Una línea por ejercicio en cuatro tramos de `paso` desde `piso`. Al pasar el puntero se ve el valor del punto más cercano.
  function linea(svg, serie, campo, unidad, piso, paso) {
    const ancho = svg.clientWidth, alto = svg.clientHeight;
    if (!ancho) return;
    const izq = 34, der = 14, arriba = 12, abajo = 26;
    const tope = piso + paso * 4;
    const tramo = (ancho - izq - der) / Math.max(1, serie.length - 1);
    const x = i => serie.length === 1 ? (izq + ancho - der) / 2 : izq + i * tramo;
    const y = v => arriba + (1 - (Math.min(v, tope) - piso) / (tope - piso)) * (alto - arriba - abajo);
    const ns = (n, a, t) => {
      const e = document.createElementNS('http://www.w3.org/2000/svg', n);
      for (const k in a) e.setAttribute(k, a[k]);
      if (t !== undefined) e.textContent = t;
      return e;
    };
    const partes = [];
    for (let v = piso; v <= tope; v += paso)
      partes.push(ns('line', { x1: izq, x2: ancho - der, y1: y(v), y2: y(v), stroke: 'var(--linea)' }),
        ns('text', { x: izq - 8, y: y(v) + 4, 'text-anchor': 'end' }, v));
    partes.push(ns('polyline', { points: serie.map((s, i) => x(i) + ',' + y(s[campo])).join(' '), fill: 'none', stroke: 'var(--acento)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
    const fin = serie.at(-1);
    partes.push(ns('circle', { cx: x(serie.length - 1), cy: y(fin[campo]), r: 5, fill: 'var(--acento)' }));
    if (serie.length > 1) partes.push(
      ns('text', { x: izq, y: alto - 6 }, fechaCorta(serie[0].fecha)),
      ns('text', { x: ancho - der, y: alto - 6, 'text-anchor': 'end' }, fechaCorta(fin.fecha)));
    partes.push(...serie.map((s, i) => {
      const g = ns('g', { class: 'punto' }), aviso = ns('g', { class: 'aviso' }), px = x(i), py = y(s[campo]);
      // El texto va hacia el lado y la altura donde hay espacio.
      const lugar = px < ancho / 3 ? 'start' : px > ancho * 2 / 3 ? 'end' : 'middle';
      const ty = py < alto / 2 ? py + 30 : py - 35;
      aviso.append(ns('line', { x1: px, x2: px, y1: arriba, y2: alto - abajo, stroke: 'var(--acento)', 'stroke-opacity': .4 }),
        ns('circle', { cx: px, cy: py, r: 5, fill: 'var(--acento)' }),
        ns('text', { class: 'valor', x: px, y: ty, 'text-anchor': lugar }, `${s[campo]} ${unidad}`),
        ns('text', { x: px, y: ty + 17, 'text-anchor': lugar }, `${fechaCorta(s.fecha)}, ${nombreNivel(s.nivel)}`));
      g.append(ns('rect', { x: px - tramo / 2, y: 0, width: tramo, height: alto, fill: 'transparent' }), aviso);
      return g;
    }));
    svg.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
    svg.setAttribute('aria-label', `Últimos ${serie.length} ejercicios. El primero: ${serie[0][campo]} ${unidad}. El más reciente: ${fin[campo]} ${unidad}.`);
    svg.replaceChildren(...partes);
    // El recuadro se ajusta al texto, que solo se puede medir ya dibujado.
    for (const aviso of svg.querySelectorAll('.aviso')) {
      const [a, b] = [...aviso.querySelectorAll('text')].map(t => t.getBBox());
      const x = Math.min(a.x, b.x);
      aviso.querySelector('text').before(ns('rect', { x: x - 8, y: a.y - 4, width: Math.max(a.x + a.width, b.x + b.width) - x + 16, height: b.y + b.height - a.y + 8, rx: 8 }));
    }
  }
  const pasoPpm = serie => [5, 10, 20, 50].find(p => Math.max(...serie.map(s => s.ppm)) <= p * 4) || 100;

  function dibujarGraficos() {
    const general = datos.historial.slice(-50);
    linea($('grafico'), general, 'ppm', 'ppm', 0, pasoPpm(general));
    // Todas las secciones usan la misma escala para poder compararlas.
    const etapas = Avances.porEtapa(datos.historial, NIVELES).map(e => ({ ...e, serie: e.serie.slice(-50) }));
    const con = etapas.filter(e => e.serie.length), sin = etapas.filter(e => !e.serie.length);
    const todos = con.flatMap(e => e.serie);
    const pasoPrecision = [5, 10].find(p => todos.every(s => s.precision >= 100 - p * 4)) || 25;
    const paso = pasoPpm(todos);
    const lineas = [];
    $('tendencias').replaceChildren(...con.map(({ etapa, serie }) => {
      const seccion = crea('section', 'tendencia');
      seccion.append(crea('h4', '', etapa));
      for (const [campo, nombre, unidad, ...escala] of [
        ['precision', 'Precisión', '%', 100 - pasoPrecision * 4, pasoPrecision],
        ['ppm', 'Velocidad', 'ppm', 0, paso]
      ]) {
        const figura = crea('figure'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('role', 'img');
        const pie = crea('figcaption', '', nombre + ', último: ');
        pie.append(crea('b', '', `${serie.at(-1)[campo]} ${unidad}`));
        figura.append(pie, svg);
        seccion.append(figura);
        lineas.push([svg, serie, campo, unidad, ...escala]);
      }
      return seccion;
    }));
    if (sin.length) $('tendencias').append(crea('p', 'ayuda', 'Todavía sin ejercicios: ' + sin.map(e => e.etapa).join(', ') + '.'));
    for (const l of lineas) linea(...l);
  }
  const vigia = new ResizeObserver(() => { if (datos.historial.length) dibujarGraficos(); });
  vigia.observe($('grafico'));

  // ---------- Páginas ----------
  // La dirección (#niveles, #avances...) dice qué página se ve; así funcionan los botones Atrás y Adelante.
  function dibujarInicio() {
    const superados = NIVELES.filter(n => datos.niveles[n.id]?.superado).length;
    $('ini-practicar').textContent = `Nivel ${nivel + 1}: ${NIVELES[nivel].nombre}`;
    $('ini-niveles').textContent = `${superados} de ${NIVELES.length} superados`;
    $('ini-avances').textContent = datos.historial.length ? `Mejor velocidad: ${datos.mejor} ppm` : 'Todavía sin ejercicios';
    $('ini-ajustes').textContent = `${Teclado.EQUIPOS[datos.equipo].nombre}, ${Teclado.DISTRIBUCIONES[datos.teclado].nombre}`;
  }
  function mostrar(enfocar) {
    const paginas = [...document.querySelectorAll('[data-pagina]')];
    const actual = paginas.find(p => '#' + p.dataset.pagina === location.hash) || paginas[0];
    for (const p of paginas) p.hidden = p !== actual;
    for (const a of document.querySelectorAll('nav a')) {
      if (a.hash === '#' + actual.dataset.pagina) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    dibujarInicio();
    scrollTo(0, 0);
    if (enfocar && actual === $('practica')) (ej.terminado ? $('res-titulo') : entrada).focus({ preventScroll: true });
  }
  addEventListener('hashchange', () => mostrar(true));

  // ---------- Inicio ----------
  const TAMANOS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];
  const AJUSTES = [
    ['equipo', 'equipo', Object.entries(Teclado.EQUIPOS).map(([id, e]) => [id, e.nombre, e.detalle, [...e.izquierda, ['', 3]]])],
    ['teclado-idioma', 'teclado', Object.entries(Teclado.DISTRIBUCIONES).map(([id, d]) => [id, d.nombre])],
    ['sonido', 'sonido', [[0, 'Apagado'], [0.35, 'Bajo'], [1, 'Normal'], [1.6, 'Alto']]]
  ];
  for (const [id, clave, opciones] of AJUSTES) {
    const grupo = crea('div', 'opciones');
    grupo.append(...opciones.map(([valor, nombre, detalle, teclas]) => {
      const opcion = crea('label', 'opcion ' + valor);
      const radio = crea('input');
      Object.assign(radio, { type: 'radio', name: clave, value: valor, id: `${id}-${valor}` });
      radio.onchange = () => {
        datos[clave] = valor;
        guardar();
        aplicarAjustes();
        if (clave === 'sonido') Sonido.tecla(true, valor);
      };
      opcion.append(radio, crea('b', '', nombre));
      if (detalle) opcion.append(crea('small', '', detalle));
      if (teclas) {
        const fila = crea('span', 'fila');
        fila.ariaHidden = 'true';
        fila.append(...teclas.map(t => muda(...t)));
        opcion.append(fila);
      }
      return opcion;
    }));
    $(id).append(grupo);
  }
  function aplicarAjustes() {
    for (const [id, clave, opciones] of AJUSTES) {
      if (!opciones.some(([valor]) => valor === datos[clave])) datos[clave] = Avances.vacio()[clave];
      $(`${id}-${datos[clave]}`).checked = true;
    }
    if (!TAMANOS.includes(datos.letra)) datos.letra = 1;
    document.body.style.setProperty('--letra', datos.letra);
    $('letra-menos').disabled = datos.letra === TAMANOS[0];
    $('letra-mas').disabled = datos.letra === TAMANOS.at(-1);
    dibujarTeclado();
    if (ej) marcarTecla();
  }
  for (const [id, paso] of [['letra-menos', -1], ['letra-mas', 1]]) $(id).onclick = () => {
    datos.letra = TAMANOS[TAMANOS.indexOf(datos.letra) + paso];
    guardar();
    aplicarAjustes();
  };

  dibujarMano('mano-izq', [0, 1, 2, 3]);
  dibujarMano('mano-der', [7, 6, 5, 4], true);

  function iniciar() {
    aplicarAjustes();
    empezar(Math.max(0, NIVELES.findIndex(n => n.id === datos.actual)), false);
    dibujarAvances();
  }
  iniciar();
  mostrar(false);
}
