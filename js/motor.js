// Lógica de un ejercicio, sin nada de pantalla.
(function (g) {
  const PAUSA_MAX = 5000; // una pausa más larga cuenta como 5 segundos

  function crear(texto) {
    const letras = [...texto.normalize('NFC')];
    const falladas = new Set(); // letras que se fallaron alguna vez, aunque se corrijan
    const malas = new Set(); // letras que siguen mal escritas
    let pos = 0, vistas = 0, activo = 0, ultima = null;

    const tiempo = ahora => activo + (ultima === null || pos >= letras.length ? 0 : Math.min(ahora - ultima, PAUSA_MAX));

    const pulsar = ahora => { activo = tiempo(ahora); ultima = ahora; };

    return {
      letras,
      malas,
      get pos() { return pos; },
      get empezado() { return ultima !== null; },
      get terminado() { return pos >= letras.length; },
      // Siempre avanza. Devuelve true si el carácter es el que tocaba.
      escribir(c, ahora) {
        if (pos >= letras.length) return false;
        pulsar(ahora);
        const bien = c === letras[pos];
        if (!bien) { malas.add(pos); falladas.add(pos); }
        vistas = Math.max(vistas, ++pos);
        return bien;
      },
      borrar(ahora) {
        if (!pos || pos >= letras.length) return;
        pulsar(ahora);
        malas.delete(--pos);
      },
      // Por letra: [veces que apareció, veces que se falló].
      porLetra() {
        const cuenta = {};
        letras.slice(0, vistas).forEach((c, i) => {
          const n = cuenta[c] ||= [0, 0];
          n[0]++;
          if (falladas.has(i)) n[1]++;
        });
        return cuenta;
      },
      medir(ahora) {
        const ms = tiempo(ahora);
        return {
          segundos: ms / 1000,
          ppm: ms > 0 ? Math.round((pos - malas.size) / 5 / (ms / 60000)) : 0,
          precision: vistas ? Math.floor(100 * (vistas - falladas.size) / vistas) : 100
        };
      }
    };
  }

  const supera = (nivel, r) => r.precision >= nivel.precision && r.ppm >= nivel.ppm;

  g.Motor = { crear, supera };
})(globalThis);
