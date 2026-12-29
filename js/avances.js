// Avances guardados en este navegador.
(function (g) {
  const CLAVE = 'mecanografia.v1';
  const vacio = () => ({ teclado: 'latam', actual: null, ejercicios: 0, segundos: 0, mejor: 0, niveles: {}, abiertos: [], historial: [], letras: {}, semanas: {} });
  // Antes de guardar `abiertos`, Frases se abría al superar Números, y Textos largos al superar Frases.
  const completar = d => ({
    ...vacio(),
    abiertos: [['numeros', 'frases'], ['frases', 'textos']].filter(([antes]) => d.niveles?.[antes]?.superado).map(([, id]) => id),
    ...d
  });

  function cargar(almacen) {
    try {
      const d = JSON.parse(almacen().getItem(CLAVE));
      if (!d || typeof d !== 'object') return vacio();
      return completar(d);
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

  // Letras falladas, de más a menos errores.
  const peores = letras => Object.entries(letras).filter(([, [, mal]]) => mal)
    .sort(([, a], [, b]) => b[1] - a[1] || a[0] - b[0]);

  // Los indicadores parten de cero; los niveles y el teclado elegido se conservan.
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
      const d = completar(copia);
      const valida = [d.ejercicios, d.segundos, d.mejor].every(Number.isFinite)
        && d.historial.every(x => objeto(x) && [x.fecha, x.ppm, x.precision].every(Number.isFinite))
        && objeto(d.niveles) && Object.values(d.niveles).every(objeto)
        && Array.isArray(d.abiertos)
        && cuentas(d.letras)
        && objeto(d.semanas) && Object.values(d.semanas).every(s => objeto(s) && cuentas(s.letras) && cuentas(s.pares));
      return valida ? d : null;
    } catch { return null; }
  }

  const abierto = (d, niveles, i) =>
    i === 0 || d.abiertos.includes(niveles[i].id) || !!d.niveles[niveles[i].id]?.superado || !!d.niveles[niveles[i - 1].id]?.superado;

  g.Avances = { vacio, cargar, guardar, registrar, peores, borrarIndicadores, leerCopia, abierto };
})(globalThis);
