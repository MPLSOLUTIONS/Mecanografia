// Avances guardados en este navegador.
(function (g) {
  const CLAVE = 'mecanografia.v1';
  const vacio = () => ({ teclado: 'latam', equipo: 'pc', sonido: 1, letra: 1, actual: null, ejercicios: 0, segundos: 0, mejor: 0, niveles: {}, historial: [], letras: {}, semanas: {} });

  function cargar(almacen) {
    try {
      const d = JSON.parse(almacen().getItem(CLAVE));
      if (!d || typeof d !== 'object') return vacio();
      return { ...vacio(), ...d };
    } catch { return vacio(); }
  }

  function guardar(almacen, datos) {
    try { almacen().setItem(CLAVE, JSON.stringify(datos)); return true; } catch { return false; }
  }

  // Lunes de la semana, en hora local: 2026-12-28.
  function semanaDe(fecha) {
    const f = new Date(fecha);
    f.setDate(f.getDate() - (f.getDay() + 6) % 7);
    return f.toLocaleDateString('sv');
  }

  function sumar(total, nuevas) {
    for (const k in nuevas) {
      const t = total[k] ||= [];
      nuevas[k].forEach((v, i) => { t[i] = (t[i] || 0) + v; });
    }
  }

  // shortcut: el historial no tiene tope y un año de práctica diaria ronda 1 MB de los 5 que da el navegador; resumir los años viejos si se llena
  function registrar(d, nivel, r, superado, fecha, letras = {}, pares = {}) {
    d.ejercicios++;
    d.segundos += r.segundos;
    d.mejor = Math.max(d.mejor, r.ppm);
    const n = d.niveles[nivel.id] ||= { superado: false, ppm: 0, precision: 0 };
    n.superado ||= superado;
    n.ppm = Math.max(n.ppm, r.ppm);
    n.precision = Math.max(n.precision, r.precision);
    d.historial.push({ fecha, nivel: nivel.id, ppm: r.ppm, precision: r.precision, completado: r.completado, segundos: Math.round(r.segundos), superado });
    sumar(d.letras, letras);
    const semana = d.semanas[semanaDe(fecha)] ||= { letras: {}, pares: {} };
    sumar(semana.letras, letras);
    sumar(semana.pares, pares);
  }

  // Con pocas apariciones, un solo error hunde el porcentaje de acierto.
  const pocosDatos = veces => veces < 20;

  // Letras falladas, de más a menos errores o, con `porAcierto`, de menor a mayor porcentaje de acierto
  // y con las de pocos datos al final.
  const peores = (letras, porAcierto) => Object.entries(letras).filter(([, [, mal]]) => mal)
    .sort(([, a], [, b]) => (porAcierto ? pocosDatos(a[0]) - pocosDatos(b[0]) || b[1] / b[0] - a[1] / a[0] : 0) || b[1] - a[1] || a[0] - b[0]);

  // El historial repartido por sección. Una sección va desde el nivel que trae `etapa` hasta la siguiente.
  function porEtapa(historial, niveles) {
    const etapas = [], de = {};
    for (const n of niveles) {
      if (n.etapa) etapas.push({ etapa: n.etapa, serie: [] });
      de[n.id] = etapas.at(-1);
    }
    for (const x of historial) de[x.nivel]?.serie.push(x);
    return etapas;
  }

  // Los indicadores parten de cero; los niveles y los ajustes se conservan.
  function borrarIndicadores(d) {
    const { ejercicios, segundos, mejor, historial, letras, semanas } = vacio();
    Object.assign(d, { ejercicios, segundos, mejor, historial, letras, semanas });
  }

  // Devuelve los avances de una copia de respaldo, o null si el archivo no es una.
  function leerCopia(texto) {
    const objeto = x => !!x && typeof x === 'object' && !Array.isArray(x);
    const cuentas = x => objeto(x) && Object.values(x).every(n => Array.isArray(n) && n.every(Number.isFinite));
    try {
      const copia = JSON.parse(texto);
      if (!objeto(copia) || !Array.isArray(copia.historial)) return null;
      const d = { ...vacio(), ...copia };
      const valida = [d.ejercicios, d.segundos, d.mejor].every(Number.isFinite)
        && d.historial.every(x => objeto(x) && [x.fecha, x.ppm, x.precision].every(Number.isFinite))
        && objeto(d.niveles) && Object.values(d.niveles).every(objeto)
        && cuentas(d.letras)
        && objeto(d.semanas) && Object.values(d.semanas).every(s => objeto(s) && cuentas(s.letras) && cuentas(s.pares));
      return valida ? d : null;
    } catch { return null; }
  }

  g.Avances = { vacio, cargar, guardar, registrar, pocosDatos, peores, porEtapa, borrarIndicadores, leerCopia };
})(globalThis);
