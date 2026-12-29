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
  function dibujarTeclado() {
    const muda = (texto, u, id) => {
      const t = crea('div', 'tecla muda', texto);
      t.style.setProperty('--u', u);
      if (id) t.dataset.id = id;
      return t;
    };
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
        [null, muda('Borrar', 2)],
        [muda('Tab', 1.5), muda('Intro', 1.5)],
        [muda('Bloq', 1.75), muda('', 1.25)],
        [muda('Mayús', 1.6, 'mayus-izq'), muda('Mayús', 2.4, 'mayus-der')]
      ][f];
      fila.append(...[antes, ...hechas, despues].filter(Boolean));
      return fila;
    });
    const ultima = crea('div', 'fila');
    ultima.append(muda('', 4), muda('Espacio', 7, 'espacio'), muda('', 4));
    $('teclado').replaceChildren(...filas, ultima, manos);
  }

  // Siluetas sobre el teclado: los dedos descansan en la fila central y los de `activos` llegan a su tecla.
  const manos = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  manos.classList.add('manos');
  let activos = {}; // dedo: id de la tecla
  function dibujarManos() {
    const centro = id => {
      const t = $('teclado').querySelector(`[data-id="${id}"]`);
      return [t.offsetLeft + t.offsetWidth / 2, t.offsetTop + t.offsetHeight / 2];
    };
    const [xa, base] = centro('2-0');
    const ancho = centro('2-1')[0] - xa, alto = centro('3-0')[1] - base;
    const quietas = [], tocan = [];
    for (const lado of [1, -1]) {
      const teclas = lado > 0 ? [0, 1, 2, 3] : [9, 8, 7, 6]; // de meñique a índice
      const medio = (centro('2-' + teclas[0])[0] + centro('2-' + teclas[3])[0]) / 2 + lado * ancho * 0.3;
      const punto = (x, y) => `${medio + lado * x * ancho} ${base + y * alto}`;
      quietas.push(`<path d="M${punto(-1.1, 2.4)}L${punto(-0.4, 2.1)} ${punto(0.4, 2.1)} ${punto(1.1, 2.3)} ${punto(1.1, 3)} ${punto(0.6, 3.5)} ${punto(-0.6, 3.5)}Z"/>`);
      const dedo = (n, nudillo, reposo) => {
        const [x, y] = activos[n] && n !== 'pulgar' ? centro(activos[n]) : reposo;
        (activos[n] ? tocan : quietas).push(`<path data-dedo="${n}" d="M${nudillo}L${x} ${y + alto * 0.12}"/>`);
      };
      teclas.forEach((k, i) => dedo(lado > 0 ? i : 7 - i, punto(-1.1 + i * 0.73, [2.4, 2.1, 2.1, 2.3][i]), centro('2-' + k)));
      dedo('pulgar', punto(1.1, 3), [centro('2-' + teclas[3])[0] + lado * ancho, centro('espacio')[1]]);
    }
    const grosor = ancho * 0.62;
    const grupo = (clase, formas) => `<g class="${clase}"><g class="contorno" stroke-width="${grosor + 4}">${formas}</g><g stroke-width="${grosor}">${formas}</g></g>`;
    manos.innerHTML = grupo('quietas', quietas.join('')) + grupo('activos', tocan.join(''));
  }
  new ResizeObserver(dibujarManos).observe($('teclado'));

  function marcarTecla() {
    for (const t of $('teclado').querySelectorAll('.toca,.dedo')) t.classList.remove('toca', 'dedo');
    activos = {};
    dibujarManos();
    if (ej.terminado) { $('pista').textContent = ''; return; }
    const c = ej.letras[ej.pos];
    const pasos = Teclado.pulsaciones(datos.teclado, c);
    const paso = pasos[tildePulsada && pasos.length > 1 ? 1 : 0];
    if (!paso) { $('pista').textContent = ''; return; }
    const enciende = id => $('teclado').querySelector(`[data-id="${id}"]`)?.classList.add('toca');
    if (paso.dedo !== null)
      for (const t of $('teclado').querySelectorAll(`[data-dedo="${paso.dedo}"]`)) t.classList.add('dedo');
    enciende(paso.id);
    if (paso.mayus) enciende(paso.dedo < 4 ? 'mayus-der' : 'mayus-izq');
    activos[paso.dedo ?? 'pulgar'] = paso.id;
    if (paso.mayus) activos[paso.dedo < 4 ? 7 : 0] = paso.dedo < 4 ? 'mayus-der' : 'mayus-izq';
    dibujarManos();

    let texto;
    if (paso.dedo === null) texto = 'Espacio, con cualquiera de los pulgares';
    else {
      const visible = paso.etiqueta.toUpperCase();
      texto = (paso.mayus ? 'Mayús + ' : '') + `${visible}, con el ${Teclado.NOMBRES_DEDOS[paso.dedo]}`;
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
      ? (ej.malas.has(ej.pos - 1) ? 'Pulsa Borrar para corregir la letra en rojo.' : ej.empezado ? 'Pulsa Esc para empezar de nuevo.' : 'Escribe para empezar. Si te equivocas, pulsa Borrar para corregir.')
      : 'Haz clic en la hoja para escribir.';
  }

  function empezar(i, enfocar) {
    nivel = i;
    datos.actual = NIVELES[i].id;
    guardar();
    clearInterval(reloj);
    ej = Motor.crear(generar(i));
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
    if (enfocar) {
      entrada.focus({ preventScroll: true });
      $('practica').scrollIntoView({ block: 'start' });
    }
    estado();
  }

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
    if (e.key === 'Escape') { e.preventDefault(); empezar(nivel, true); return; }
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
    if (document.activeElement === document.body && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === 'Dead') && scrollY < 200)
      entrada.focus({ preventScroll: true });
  });
  $('seguir').onclick = () => empezar(nivel + 1, true);
  $('repetir').onclick = () => empezar(nivel, true);

  // ---------- Niveles ----------
  function dibujarNiveles() {
    $('lista').replaceChildren(...NIVELES.flatMap((n, i) => {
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
      if (!n.etapa) return li;
      const etapa = crea('li', 'etapa');
      etapa.append(crea('h3', '', n.etapa));
      return [etapa, li];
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

  function dibujarErrores(id, letras, max) {
    const peores = Avances.peores(letras).slice(0, max);
    if (!peores.length) { $(id).replaceChildren(crea('caption', '', 'Sin errores')); return; }
    $(id).innerHTML = '<thead><tr><th>Letra</th><th>Errores</th><th>Veces que apareció</th><th>Aciertos</th></tr></thead><tbody></tbody>';
    $(id).tBodies[0].append(...peores.map(([c, [veces, mal]]) => {
      const aciertos = Math.floor(100 * (veces - mal) / veces);
      const tr = crea('tr');
      tr.append(crea('td', '', c === ' ' ? 'espacio' : c), crea('td', '', mal), crea('td', '', veces), crea('td'));
      tr.lastChild.append(crea('span', color(aciertos), aciertos + ' %'));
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
    dibujarGrafico();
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

  function dibujarGrafico() {
    const svg = $('grafico'), ancho = svg.clientWidth, alto = 240;
    if (!ancho) return;
    const serie = datos.historial.slice(-50);
    const izq = 34, der = 14, arriba = 12, abajo = 26;
    const paso = [5, 10, 20, 50].find(p => Math.max(...serie.map(s => s.ppm)) <= p * 4) || 100;
    const max = paso * 4;
    const x = i => serie.length === 1 ? (izq + ancho - der) / 2 : izq + i * (ancho - izq - der) / (serie.length - 1);
    const y = v => arriba + (1 - Math.min(v, max) / max) * (alto - arriba - abajo);
    const ns = (n, a, t) => {
      const e = document.createElementNS('http://www.w3.org/2000/svg', n);
      for (const k in a) e.setAttribute(k, a[k]);
      if (t !== undefined) e.textContent = t;
      return e;
    };
    const puntos = serie.map((s, i) => ({ x: x(i), y: y(s.ppm), s }));
    const partes = [];
    for (let v = 0; v <= max; v += paso)
      partes.push(ns('line', { x1: izq, x2: ancho - der, y1: y(v), y2: y(v), stroke: 'var(--linea)' }),
        ns('text', { x: izq - 8, y: y(v) + 4, 'text-anchor': 'end' }, v));
    partes.push(ns('polyline', { points: puntos.map(p => p.x + ',' + p.y).join(' '), fill: 'none', stroke: 'var(--acento)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
    const fin = puntos.at(-1);
    partes.push(ns('circle', { cx: fin.x, cy: fin.y, r: 5, fill: 'var(--acento)' }));
    if (serie.length > 1) partes.push(
      ns('text', { x: izq, y: alto - 6 }, fechaCorta(serie[0].fecha)),
      ns('text', { x: ancho - der, y: alto - 6, 'text-anchor': 'end' }, fechaCorta(fin.s.fecha)));
    svg.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
    svg.setAttribute('aria-label', `Velocidad de los últimos ${serie.length} ejercicios. El más reciente: ${fin.s.ppm} ppm.`);
    svg.replaceChildren(...partes);
  }
  const vigia = new ResizeObserver(() => { if (datos.historial.length) dibujarGrafico(); });
  vigia.observe($('grafico'));

  // ---------- Inicio ----------
  for (const [id, d] of Object.entries(Teclado.DISTRIBUCIONES)) $('distribucion').append(new Option(d.nombre, id));
  $('distribucion').onchange = e => {
    datos.teclado = e.target.value;
    guardar();
    dibujarTeclado();
    marcarTecla();
  };

  const VOLUMENES = [[1, 'normal'], [1.6, 'alto'], [0, 'apagado'], [0.35, 'bajo']];
  const TAMANOS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];
  const volumen = () => VOLUMENES.findIndex(([v]) => v === datos.sonido);
  function aplicarAjustes() {
    if (volumen() < 0) datos.sonido = 1;
    if (!TAMANOS.includes(datos.letra)) datos.letra = 1;
    $('sonido').textContent = 'Sonido: ' + VOLUMENES[volumen()][1];
    $('texto').style.setProperty('--letra', datos.letra);
    $('letra-menos').disabled = datos.letra === TAMANOS[0];
    $('letra-mas').disabled = datos.letra === TAMANOS.at(-1);
  }
  const ajustar = (id, cambio) => {
    // Con el ratón el foco sigue en la hoja: se puede ajustar y seguir escribiendo.
    $(id).onmousedown = e => e.preventDefault();
    $(id).onclick = () => { cambio(); guardar(); aplicarAjustes(); };
  };
  ajustar('sonido', () => {
    datos.sonido = VOLUMENES[(volumen() + 1) % VOLUMENES.length][0];
    Sonido.tecla(true, datos.sonido);
  });
  ajustar('letra-menos', () => { datos.letra = TAMANOS[TAMANOS.indexOf(datos.letra) - 1]; });
  ajustar('letra-mas', () => { datos.letra = TAMANOS[TAMANOS.indexOf(datos.letra) + 1]; });

  function iniciar() {
    aplicarAjustes();
    if (!Teclado.DISTRIBUCIONES[datos.teclado]) datos.teclado = 'latam';
    $('distribucion').value = datos.teclado;
    dibujarTeclado();
    empezar(Math.max(0, NIVELES.findIndex(n => n.id === datos.actual)), false);
    dibujarAvances();
  }
  iniciar();
}
