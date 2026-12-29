// Lógica de un ejercicio, sin nada de pantalla.
(function (g) {
  const PAUSA_MAX = 5000; // una pausa más larga cuenta como 5 segundos

  function crear(texto) {
    const letras = [...texto.normalize('NFC')];
    const conError = new Set();
    let pos = 0, activo = 0, ultima = null;

    const tiempo = ahora => activo + (ultima === null || pos >= letras.length ? 0 : Math.min(ahora - ultima, PAUSA_MAX));

    return {
      letras,
      conError,
      get pos() { return pos; },
      get empezado() { return ultima !== null; },
      get terminado() { return pos >= letras.length; },
      // Devuelve true si el carácter es el que tocaba. Si no lo es, no se avanza.
      escribir(c, ahora) {
        if (pos >= letras.length) return false;
        if (ultima !== null) activo += Math.min(ahora - ultima, PAUSA_MAX);
        ultima = ahora;
        if (c === letras[pos]) { pos++; return true; }
        conError.add(pos); // varios fallos en la misma letra cuentan como uno
        return false;
      },
      medir(ahora) {
        const ms = tiempo(ahora);
        const vistos = pos + (conError.has(pos) ? 1 : 0);
        return {
          segundos: ms / 1000,
          ppm: ms > 0 ? Math.round(pos / 5 / (ms / 60000)) : 0,
          precision: vistos ? Math.floor(100 * (vistos - conError.size) / vistos) : 100
        };
      }
    };
  }

  const supera = (nivel, r) => r.precision >= nivel.precision && r.ppm >= nivel.ppm;

  g.Motor = { crear, supera };
})(globalThis);
