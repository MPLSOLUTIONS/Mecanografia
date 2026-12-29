// Avances guardados en este navegador.
(function (g) {
  const CLAVE = 'mecanografia.v1';
  const MAX_HISTORIAL = 500;
  const vacio = () => ({ teclado: 'latam', actual: null, ejercicios: 0, segundos: 0, mejor: 0, niveles: {}, historial: [] });

  function cargar(almacen) {
    try {
      const d = JSON.parse(almacen().getItem(CLAVE));
      return d && typeof d === 'object' ? { ...vacio(), ...d } : vacio();
    } catch { return vacio(); }
  }

  function guardar(almacen, datos) {
    try { almacen().setItem(CLAVE, JSON.stringify(datos)); return true; } catch { return false; }
  }

  function registrar(d, nivel, r, superado, fecha) {
    d.ejercicios++;
    d.segundos += r.segundos;
    d.mejor = Math.max(d.mejor, r.ppm);
    const n = d.niveles[nivel.id] ||= { superado: false, ppm: 0, precision: 0 };
    n.superado ||= superado;
    n.ppm = Math.max(n.ppm, r.ppm);
    n.precision = Math.max(n.precision, r.precision);
    d.historial.push({ fecha, nivel: nivel.id, ppm: r.ppm, precision: r.precision, superado });
    d.historial = d.historial.slice(-MAX_HISTORIAL);
  }

  const abierto = (d, niveles, i) =>
    i === 0 || !!d.niveles[niveles[i].id]?.superado || !!d.niveles[niveles[i - 1].id]?.superado;

  g.Avances = { vacio, cargar, guardar, registrar, abierto };
})(globalThis);
