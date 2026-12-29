// Distribuciones de teclado: cada tecla es [normal, con mayúsculas].
(function (g) {
  const fila = s => s.split(' ').map(t => [...t]);
  const letras = s => [...s].map(c => [c, c.toUpperCase()]);
  const abajo = [['<', '>'], ...letras('zxcvbnm'), [',', ';'], ['.', ':'], ['-', '_']];

  const DISTRIBUCIONES = {
    latam: {
      nombre: 'Latinoamericano',
      filas: [
        fila('|° 1! 2" 3# 4$ 5% 6& 7/ 8( 9) 0= \'? ¿¡'),
        [...letras('qwertyuiop'), ['´', '¨'], ['+', '*']],
        [...letras('asdfghjklñ'), ['{', '['], ['}', ']']],
        abajo
      ]
    },
    espana: {
      nombre: 'España',
      filas: [
        fila('ºª 1! 2" 3· 4$ 5% 6& 7/ 8( 9) 0= \'? ¡¿'),
        [...letras('qwertyuiop'), ['`', '^'], ['+', '*']],
        [...letras('asdfghjklñ'), ['´', '¨'], ['ç', 'Ç']],
        abajo
      ]
    }
  };

  // Teclas especiales, como [texto, ancho]. La fila de letras es igual en PC y en Mac.
  const EQUIPOS = {
    pc: {
      nombre: 'PC', detalle: 'Windows o Linux',
      borrar: 'Borrar', tab: 'Tab', intro: 'Intro', bloq: 'Bloq', mayus: 'Mayús',
      izquierda: [['Ctrl', 1.3], ['Win', 1.25], ['Alt', 1.25]], espacio: 6.1,
      derecha: [['Alt Gr', 1.3], ['Win', 1.25], ['Menú', 1.25], ['Ctrl', 1.3]]
    },
    mac: {
      nombre: 'Mac', detalle: 'Apple',
      borrar: '⌫', tab: '⇥', intro: '↩', bloq: '⇪', mayus: '⇧',
      izquierda: [['fn', 1], ['⌃', 1], ['⌥', 1.1], ['⌘', 1.3]], espacio: 5.2,
      derecha: [['⌘', 1.3], ['⌥', 1.1], ['←', 1], ['↑↓', 1], ['→', 1]]
    }
  };

  // Dedo de cada columna. 0 a 3: mano izquierda, de meñique a índice; 4 a 7: derecha, de índice a meñique.
  const DEDOS = [
    [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7],
    [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7],
    [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7],
    [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7]
  ];
  const NOMBRES_DEDOS = [
    'meñique izquierdo', 'anular izquierdo', 'medio izquierdo', 'índice izquierdo',
    'índice derecho', 'medio derecho', 'anular derecho', 'meñique derecho'
  ];
  const TILDES = { '\u0301': '´', '\u0308': '¨' };

  function buscar(dist, c) {
    if (c === ' ') return { id: 'espacio', etiqueta: 'espacio', mayus: false, dedo: null };
    const filas = DISTRIBUCIONES[dist].filas;
    for (let f = 0; f < filas.length; f++)
      for (let k = 0; k < filas[f].length; k++) {
        const nivel = filas[f][k].indexOf(c);
        if (nivel >= 0) return { id: f + '-' + k, etiqueta: filas[f][k][0], mayus: nivel === 1, dedo: DEDOS[f][k] };
      }
    return null;
  }

  // Pulsaciones necesarias para escribir un carácter: «á» son dos, la tilde y la letra.
  function pulsaciones(dist, c) {
    const directa = buscar(dist, c);
    if (directa) return [directa];
    const [base, marca] = c.normalize('NFD');
    const tilde = TILDES[marca] && buscar(dist, TILDES[marca]);
    const letra = buscar(dist, base);
    return tilde && letra ? [tilde, letra] : [];
  }

  g.Teclado = { DISTRIBUCIONES, EQUIPOS, DEDOS, NOMBRES_DEDOS, pulsaciones };
})(globalThis);
