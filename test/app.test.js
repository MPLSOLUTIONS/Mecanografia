const test = require('node:test');
const assert = require('node:assert');
for (const f of ['teclado', 'niveles', 'motor', 'avances']) require(`../js/${f}.js`);
const { NIVELES, generar, palabrasDe } = globalThis.Niveles;
const { Teclado, Motor, Avances } = globalThis;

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
  assert.deepEqual(e.medir(t + 99999), { segundos: 12, ppm: 10, precision: 90 });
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

test('superar un nivel abre el siguiente, y los avances se recuperan', () => {
  const caja = {};
  const almacen = () => ({ getItem: k => caja[k] ?? null, setItem: (k, v) => { caja[k] = v; } });
  const d = Avances.cargar(almacen);
  assert.equal(Avances.abierto(d, NIVELES, 1), false);
  Avances.registrar(d, NIVELES[0], { ppm: 3, precision: 99, segundos: 10 }, false, 1);
  assert.equal(Avances.abierto(d, NIVELES, 1), false);
  Avances.registrar(d, NIVELES[0], { ppm: 20, precision: 99, segundos: 10 }, true, 2);
  Avances.guardar(almacen, d);
  const otra = Avances.cargar(almacen);
  assert.equal(Avances.abierto(otra, NIVELES, 1), true);
  assert.equal(Avances.abierto(otra, NIVELES, 2), false);
  assert.equal(otra.historial.length, 2);
});

test('un nivel ya abierto sigue abierto aunque se agreguen niveles antes', () => {
  const abre = (d, id) => Avances.abierto(d, NIVELES, NIVELES.findIndex(n => n.id === id));
  const cargar = d => Avances.cargar(() => ({ getItem: () => JSON.stringify(d) }));
  const viejo = cargar({ niveles: { numeros: { superado: true } } }); // guardado sin `abiertos`
  assert.equal(abre(viejo, 'combinaciones'), true);
  assert.equal(abre(viejo, 'teclado'), false);
  assert.equal(abre(viejo, 'frases'), true);
  const nuevo = cargar({ niveles: { numeros: { superado: true } }, abiertos: ['numeros'] });
  assert.equal(abre(nuevo, 'frases'), false);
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
  assert.deepEqual(letras, { c: [1, 0], a: [2, 1], s: [1, 0] });

  const d = Avances.vacio();
  d.teclado = 'espana';
  const r = { ppm: 20, precision: 75, segundos: 10 };
  Avances.registrar(d, NIVELES[0], r, true, 1, letras);
  Avances.registrar(d, NIVELES[0], r, true, 2, { a: [1, 1], s: [3, 3] });
  assert.deepEqual(Avances.peores(d.letras), [['a', [3, 2]], ['s', [4, 3]]].reverse());

  Avances.borrarIndicadores(d);
  assert.deepEqual({ ...d, niveles: {} }, { ...Avances.vacio(), teclado: 'espana' });
  assert.equal(Avances.abierto(d, NIVELES, 1), true);
});
