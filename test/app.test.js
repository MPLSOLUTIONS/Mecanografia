const test = require('node:test');
const assert = require('node:assert');
for (const f of ['teclado', 'textos', 'niveles', 'motor', 'avances']) require(`../js/${f}.js`);
const { NIVELES, generar, palabrasDe } = globalThis.Niveles;
const { Teclado, Textos, Motor, Avances } = globalThis;

test('cada ejercicio se puede escribir en las dos distribuciones', () => {
  for (let i = 0; i < NIVELES.length; i++)
    for (let v = 0; v < 40; v++) {
      const texto = generar(i);
      assert.ok(texto.length >= 80, `${NIVELES[i].id}: ${texto}`);
      assert.doesNotMatch(texto, /undefined|  |^ | $/);
      for (const d of Object.keys(Teclado.DISTRIBUCIONES))
        for (const c of texto) assert.ok(Teclado.pulsaciones(d, c).length, `${NIVELES[i].id} ${d}: «${c}»`);
    }
});

test('todas las frases y textos se pueden escribir, sin repetidos', () => {
  for (const [id, [cuantos, lista]] of Object.entries(Textos)) {
    assert.ok(NIVELES.some(n => n.id === id), id);
    assert.ok(lista.length > cuantos, id);
    assert.equal(new Set(lista).size, lista.length, id);
    for (const frase of lista) for (const d of Object.keys(Teclado.DISTRIBUCIONES)) for (const c of frase)
      assert.ok(Teclado.pulsaciones(d, c).length, `${id} ${d}: «${c}» en ${frase}`);
  }
});

test('los primeros niveles solo usan letras ya aprendidas y hay palabras de sobra', () => {
  let letras = ' ';
  NIVELES.slice(0, 10).forEach((n, i) => {
    letras += n.nuevas;
    for (let v = 0; v < 40; v++) for (const c of generar(i)) assert.ok(letras.includes(c), `${n.id}: «${c}»`);
    if (n.tipo !== 'patrones') assert.ok(palabrasDe(i).conNuevas.length >= 10, n.id);
  });
});

test('las tildes son dos pulsaciones y cambian con la distribución', () => {
  assert.deepEqual(Teclado.pulsaciones('latam', 'á').map(p => p.etiqueta), ['´', 'a']);
  assert.notEqual(Teclado.pulsaciones('latam', 'á')[0].id, Teclado.pulsaciones('espana', 'á')[0].id);
  assert.equal(Teclado.pulsaciones('latam', 'ü')[0].mayus, true);
  assert.equal(Teclado.pulsaciones('latam', '¿')[0].mayus, false);
  assert.equal(Teclado.pulsaciones('espana', '¿')[0].mayus, true);
  assert.equal(Teclado.pulsaciones('latam', 'ñ').length, 1);
});

test('un error avanza, se puede borrar y sigue contando en la precisión', () => {
  const e = Motor.crear('hola mundo');
  e.borrar(0); // al principio no hay nada que borrar
  assert.equal(e.pos, 0);
  let t = 0;
  assert.equal(e.escribir('x', t), false);
  assert.equal(e.pos, 1);
  assert.ok(e.malas.has(0));
  e.borrar(t);
  assert.equal(e.pos, 0);
  assert.equal(e.malas.size, 0);
  for (const c of 'hola mundo') assert.ok(e.escribir(c, t += 1200));
  assert.ok(e.terminado);
  assert.deepEqual(e.medir(t + 99999), { segundos: 12, ppm: 10, precision: 90, completado: 100 });
});

test('las letras sin corregir no suman velocidad', () => {
  const e = Motor.crear('hola mundo');
  let t = 0;
  for (const c of 'xxxxx') e.escribir(c, t += 1000);
  assert.equal(e.medir(t).ppm, 0);
  assert.equal(e.medir(t).precision, 0);
});

test('las pausas largas cuentan como cinco segundos', () => {
  const e = Motor.crear('ab');
  e.escribir('a', 0);
  e.escribir('b', 600000);
  assert.equal(e.medir(600000).segundos, 5);
});

test('los avances se guardan y se recuperan', () => {
  const caja = {};
  const almacen = () => ({ getItem: k => caja[k] ?? null, setItem: (k, v) => { caja[k] = v; } });
  const d = Avances.cargar(almacen);
  Avances.registrar(d, NIVELES[0], { ppm: 3, precision: 99, segundos: 10 }, false, 1);
  Avances.registrar(d, NIVELES[0], { ppm: 20, precision: 99, segundos: 10 }, true, 2);
  Avances.guardar(almacen, d);
  const otra = Avances.cargar(almacen);
  assert.equal(otra.historial.length, 2);
  assert.deepEqual(otra.niveles.inicio, { superado: true, ppm: 20, precision: 99 });
});

test('si el navegador no deja guardar, la app sigue', () => {
  const roto = () => { throw new Error('bloqueado'); };
  assert.deepEqual(Avances.cargar(roto), Avances.vacio());
  assert.equal(Avances.guardar(roto, {}), false);
});

test('cuenta los errores por letra, los suma y se pueden borrar sin perder niveles', () => {
  const e = Motor.crear('casa');
  let t = 0;
  e.escribir('c', t);
  e.escribir('x', t += 100);
  e.borrar(t += 100);
  for (const c of 'asa') e.escribir(c, t += 100); // corregir no quita el error
  const letras = e.porLetra();
  assert.deepEqual(letras, { c: [1, 0, 0, 0], a: [2, 1, 100, 1], s: [1, 0, 100, 1] });

  const d = Avances.vacio();
  Object.assign(d, { teclado: 'espana', sonido: 0, letra: 1.3 });
  const r = { ppm: 20, precision: 75, segundos: 10 };
  Avances.registrar(d, NIVELES[0], r, true, 1, letras);
  Avances.registrar(d, NIVELES[0], r, true, 2, { a: [1, 1], s: [3, 3] });
  assert.deepEqual(Avances.peores(d.letras), [['s', [4, 3, 100, 1]], ['a', [3, 2, 100, 1]]]);

  Avances.borrarIndicadores(d);
  assert.deepEqual({ ...d, niveles: {} }, { ...Avances.vacio(), teclado: 'espana', sonido: 0, letra: 1.3 });
});

test('completado es la parte que queda bien escrita, y corregir la sube', () => {
  const e = Motor.crear('hola');
  e.escribir('h', 0);
  e.escribir('x', 100);
  assert.equal(e.medir(100).completado, 25);
  e.borrar(200);
  for (const c of 'ola') e.escribir(c, 300);
  assert.equal(e.medir(300).completado, 100);
  assert.equal(e.medir(300).precision, 75);
});

test('mide el tiempo por letra y por par, sin contar pausas, errores ni espacios', () => {
  const e = Motor.crear('que sí');
  let t = 0;
  for (const [c, demora] of [['q', 0], ['u', 300], ['e', 9000], [' ', 200], ['x', 200], ['í', 400]]) e.escribir(c, t += demora);
  assert.deepEqual(e.porPar(), { qu: [1, 0, 300, 1], ue: [1, 0, 0, 0], 'sí': [1, 0, 400, 1] });
  assert.deepEqual(e.porLetra().s, [1, 1, 0, 0]);
});

test('guarda todo el historial y agrupa las letras por semana, de lunes a domingo', () => {
  const d = Avances.vacio();
  d.letras = { a: [5, 2] }; // formato anterior, sin tiempos
  const r = { ppm: 20, precision: 90, completado: 100, segundos: 10 };
  const dia = n => new Date(2026, 11, n, 12).getTime();
  for (const n of [27, 28, 31]) Avances.registrar(d, NIVELES[0], r, true, dia(n), { a: [1, 0, 150, 1] }, { la: [1, 0, 150, 1] });
  assert.deepEqual(d.semanas, {
    '2026-12-21': { letras: { a: [1, 0, 150, 1] }, pares: { la: [1, 0, 150, 1] } },
    '2026-12-28': { letras: { a: [2, 0, 300, 2] }, pares: { la: [2, 0, 300, 2] } }
  });
  assert.deepEqual(d.letras, { a: [8, 2, 450, 3] });
  for (let i = 0; i < 600; i++) Avances.registrar(d, NIVELES[0], r, true, dia(31));
  assert.equal(d.historial.length, 603);
  assert.deepEqual(Avances.leerCopia(JSON.stringify(d)), d);
});

test('acepta copias del formato anterior y rechaza archivos que no son una copia', () => {
  const { semanas, ...anterior } = Avances.vacio();
  assert.deepEqual(Avances.leerCopia(JSON.stringify(anterior)), Avances.vacio());
  for (const malo of ['', 'hola', 'null', '[]', '{}', '{"historial":[{}]}', '{"historial":[],"letras":{"a":3}}', '{"historial":[],"semanas":{"x":{}}}'])
    assert.equal(Avances.leerCopia(malo), null, malo);
});

test('reparte el historial por sección, en orden y sin los niveles que ya no existen', () => {
  const x = nivel => ({ nivel });
  const etapas = Avances.porEtapa([x('tildes'), x('inicio'), x('borrado'), x(NIVELES[1].id)], NIVELES);
  assert.equal(etapas.length, 6);
  assert.deepEqual(etapas[0], { etapa: 'Movilidad de dedos', serie: [x('inicio'), x(NIVELES[1].id)] });
  assert.deepEqual(etapas[1].serie, [x('tildes')]);
  assert.deepEqual(etapas[2].serie, []);
});

test('index.html pide la versión actual de los archivos, para que el navegador no los mezcle con los que guardó antes', () => {
  const { readFileSync } = require('node:fs');
  const leer = f => readFileSync(`${__dirname}/../${f}`, 'utf8');
  const rutas = [...leer('index.html').matchAll(/(?:src|href)="((?:js\/|estilos)[^"?]*)(?:\?v=(\w*))?"/g)];
  assert.equal(rutas.length, 8);
  const suma = require('node:crypto').createHash('sha256');
  for (const [, ruta] of rutas) suma.update(leer(ruta));
  const version = suma.digest('hex').slice(0, 8);
  for (const [, ruta, v] of rutas) assert.equal(v, version, `${ruta}: en index.html, cambia todas las versiones a ?v=${version}`);
});
