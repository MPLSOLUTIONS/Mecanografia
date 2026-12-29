// Lógica de un ejercicio, sin nada de pantalla.
(function (g) {
  const PAUSA_MAX = 5000; // una pausa más larga cuenta como 5 segundos
  const DUDA_MAX = 2000; // más que esto es una pausa, no una letra lenta

  function crear(texto) {
    const letras = [...texto.normalize('NFC')];
    const falladas = new Set(); // letras que se fallaron alguna vez, aunque se corrijan
    const malas = new Set(); // letras que siguen mal escritas
    const tiempos = []; // milisegundos de cada letra acertada al primer intento
    let pos = 0, vistas = 0, activo = 0, ultima = null;

    const tiempo = ahora => activo + (ultima === null || pos >= letras.length ? 0 : Math.min(ahora - ultima, PAUSA_MAX));

    const pulsar = ahora => { activo = tiempo(ahora); ultima = ahora; };

    // Por clave: [veces que apareció, veces que se falló, milisegundos, veces medidas].
    function contar(clave) {
      const cuenta = {};
      for (let i = 0; i < vistas; i++) {
        const k = clave(i);
        if (!k) continue;
        const n = cuenta[k] ||= [0, 0, 0, 0];
        n[0]++;
        if (falladas.has(i)) n[1]++;
        if (tiempos[i] !== undefined) { n[2] += tiempos[i]; n[3]++; }
      }
      return cuenta;
    }

    return {
      letras,
      malas,
      get pos() { return pos; },
      get empezado() { return ultima !== null; },
      get terminado() { return pos >= letras.length; },
      // Siempre avanza. Devuelve true si el carácter es el que tocaba.
      escribir(c, ahora) {
        if (pos >= letras.length) return false;
        const demora = ultima === null ? Infinity : ahora - ultima;
        pulsar(ahora);
        const bien = c === letras[pos];
        if (bien && pos === vistas && demora <= DUDA_MAX) tiempos[pos] = Math.round(demora);
        if (!bien) { malas.add(pos); falladas.add(pos); }
        vistas = Math.max(vistas, ++pos);
        return bien;
      },
      borrar(ahora) {
        if (!pos || pos >= letras.length) return;
        pulsar(ahora);
        malas.delete(--pos);
      },
      porLetra: () => contar(i => letras[i]),
      porPar: () => contar(i => i > 0 && letras[i - 1] !== ' ' && letras[i] !== ' ' && letras[i - 1] + letras[i]),
      medir(ahora) {
        const ms = tiempo(ahora);
        return {
          segundos: ms / 1000,
          ppm: ms > 0 ? Math.round((pos - malas.size) / 5 / (ms / 60000)) : 0,
          precision: vistas ? Math.floor(100 * (vistas - falladas.size) / vistas) : 100,
          completado: Math.floor(100 * (pos - malas.size) / letras.length)
        };
      }
    };
  }

  const supera = (nivel, r) => r.precision >= nivel.precision && r.ppm >= nivel.ppm;

  g.Motor = { crear, supera };
})(globalThis);
