// Avances guardados en este navegador.
(function (g) {
  const CLAVE = 'mecanografia.v1';
  const MAX_HISTORIAL = 500;
  const vacio = () => ({ teclado: 'latam', actual: null, ejercicios: 0, segundos: 0, mejor: 0, niveles: {}, abiertos: [], historial: [], letras: {} });

  function cargar(almacen) {
    try {
      const d = JSON.parse(almacen().getItem(CLAVE));
      if (!d || typeof d !== 'object') return vacio();
      // Antes de guardar `abiertos`, Frases se abría al superar Números.
      return { ...vacio(), abiertos: d.niveles?.numeros?.superado ? ['frases'] : [], ...d };
    } catch { return vacio(); }
  }

  function guardar(almacen, datos) {
    try { almacen().setItem(CLAVE, JSON.stringify(datos)); return true; } catch { return false; }
  }

  function registrar(d, nivel, r, superado, fecha, letras = {}) {
    d.ejercicios++;
    d.segundos += r.segundos;
    d.mejor = Math.max(d.mejor, r.ppm);
    const n = d.niveles[nivel.id] ||= { superado: false, ppm: 0, precision: 0 };
    n.superado ||= superado;
    n.ppm = Math.max(n.ppm, r.ppm);
    n.precision = Math.max(n.precision, r.precision);
    d.historial.push({ fecha, nivel: nivel.id, ppm: r.ppm, precision: r.precision, superado });
    d.historial = d.historial.slice(-MAX_HISTORIAL);
    for (const c in letras) {
      const t = d.letras[c] ||= [0, 0];
      t[0] += letras[c][0];
      t[1] += letras[c][1];
    }
  }

  // Letras falladas, de más a menos errores.
  const peores = letras => Object.entries(letras).filter(([, [, mal]]) => mal)
    .sort(([, a], [, b]) => b[1] - a[1] || a[0] - b[0]);

  // Los indicadores parten de cero; los niveles y el teclado elegido se conservan.
  function borrarIndicadores(d) {
    const { ejercicios, segundos, mejor, historial, letras } = vacio();
    Object.assign(d, { ejercicios, segundos, mejor, historial, letras });
  }

  const abierto = (d, niveles, i) =>
    i === 0 || d.abiertos.includes(niveles[i].id) || !!d.niveles[niveles[i].id]?.superado || !!d.niveles[niveles[i - 1].id]?.superado;

  g.Avances = { vacio, cargar, guardar, registrar, peores, borrarIndicadores, abierto };
})(globalThis);
