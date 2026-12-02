# Página web de Agus Marenzi · Artista 3D

Se publica sola en **https://agustinamarenzi.github.io** cada vez que se guarda un cambio acá.

## Cómo editar algo vos misma
1. Abrí el archivo que quieras cambiar (por ejemplo `index.html`) y tocá el lápiz ✏️ (arriba a la derecha).
2. Cambiá el texto. Por ejemplo, para cambiar un botón buscá `Conoce mi Trabajo` y escribí otra cosa.
3. Abajo tocá **Commit changes** (o arriba a la derecha). En 1 o 2 minutos se ve en la página.

## Qué hay en cada archivo
- `index.html` → los textos y el orden de las cosas.
- `estilos.css` → colores, tamaños y posiciones. Arriba de todo están los colores (`--violeta`, `--marron`, etc.).
- `img/` → las imágenes (stickers del título).
- `fonts/` → las tipografías: Albert Sans (títulos) y Fraunces (texto). Las dos son gratis y de uso comercial libre (licencia SIL Open Font License).

> Nota: el título ahora usa **Classica Bold** de Wojciech Kalinowski (wmk69), también bajo licencia SIL Open Font License 1.1, que permite uso comercial.

## La esfera
Está hecha a mano con Three.js (archivo `esfera.js`), sin Spline: no tiene cartel ni se pixela.
- Tamaño y cuánto se ve: en `estilos.css`, `--esfera-tamano` y `--esfera-se-ve`.
- Colores, cantidad de esferitas, cuánto se abre y velocidad de giro: arriba de todo en `esfera.js`.
- Título: `--tamano-titulo` y `--peso-titulo` (400 = Classica Book, 700 = Classica Bold) en `estilos.css`.
