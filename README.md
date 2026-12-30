# Práctica de mecanografía

App web en español para practicar mecanografía y aprender a escribir sin mirar el teclado.

**Abrir la app: https://mplsolutions.github.io/Mecanografia/**

## Qué hace

- Tiene cien niveles en nueve etapas, desde las primeras teclas hasta textos a 60 palabras por minuto, con clases por tema como viajes, cocina, ciencia o historia. Se pueden elegir en cualquier orden, y cada uno tiene su meta de precisión y velocidad.
- Muestra en pantalla la tecla que toca y el dedo que corresponde: cada tecla lleva el color de su dedo y dos manos pequeñas marcan cuál usar. Se puede elegir teclado de PC (Windows o Linux) o Mac, latinoamericano o de España.
- Suena distinto cuando aciertas y cuando te equivocas, y permite borrar para corregir. El volumen se puede subir, bajar o apagar.
- Permite agrandar o achicar la letra del ejercicio.
- Está ordenada en páginas: una de inicio para elegir sección, Practicar, Niveles, Avances y Ajustes.
- Muestra tu velocidad, tu precisión y las letras en que más fallas.

Los avances se guardan en el navegador que uses, sin cuentas. No pasan a otro navegador ni a otro computador, y se pierden si borras los datos de navegación. La versión web y la copia descargada guardan avances por separado.

## Abrirla desde tu computador

1. En GitHub, pulsa **Code** y luego **Download ZIP**.
2. Descomprime el archivo.
3. Haz doble clic en `index.html`.

No hay que instalar ni compilar nada.

## Archivos

- `js/niveles.js`: niveles, metas y ejercicios de teclas y palabras.
- `js/textos.js`: frases y textos de cada clase.
- `js/teclado.js`: distribuciones latinoamericana y de España, teclas especiales de PC y Mac, y el dedo de cada tecla.
- `js/motor.js`: cálculo de velocidad y precisión.
- `js/sonido.js`: sonido de las teclas. `js/golpes.js` trae los golpes grabados de una máquina de escribir (CC0, de OpenGameArt).
- `js/avances.js`: avances guardados en `localStorage`.
- `js/app.js`: pantalla.

## Pruebas

Con Node 22 o posterior: `npm test`

Al cambiar un archivo de `js/` o `estilos.css`, las pruebas indican la nueva versión (`?v=...`) que hay que poner en `index.html`. Sin eso, el navegador podría mezclar archivos nuevos con otros que ya tenía guardados.
