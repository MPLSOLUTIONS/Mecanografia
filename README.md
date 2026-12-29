# Práctica de mecanografía

App web en español para practicar mecanografía. Tiene quince niveles que se desbloquean al alcanzar una precisión y una velocidad, y guarda los avances en el navegador.

## Usarla

Abre `index.html` en el navegador. No hay que instalar ni compilar nada.

## Archivos

- `js/niveles.js`: niveles, metas, palabras y textos.
- `js/teclado.js`: distribuciones latinoamericana y de España, y el dedo de cada tecla.
- `js/motor.js`: cálculo de velocidad y precisión.
- `js/sonido.js`: sonido de las teclas.
- `js/avances.js`: avances guardados en `localStorage`.
- `js/app.js`: pantalla.

## Pruebas

Con Node 22 o posterior: `npm test`
