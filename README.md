# HemoAwards 2026

Presentación independiente creada con Astro.

## Empezar

```sh
npm install
npm run dev
```

Astro mostrará la dirección local en la terminal. Usa `npm run build` para generar la versión estática en `dist/`.

## Editar nominaciones y ganadores

Abre `src/data/hemoawards.js`. Cada categoría contiene, en este orden: emoji, nombre del premio, título corto, descripción y lista de nominados. Cambia `GANADORES` para fijar al ganador de cada categoría, usando el número de categoría como clave. Deja el valor vacío para elegir un nominado al azar.

Las fotos se asocian por nombre en `FOTOS`. Coloca los archivos en `public/img/` y usa la ruta `/img/Nombre.jpeg` (por ejemplo `"/img/Monica.jpeg"`). Los nominados sin foto usan `PHOTO`, una silueta temporal; reemplaza `PHOTO` por su ruta cuando tengas la imagen.

Para la imagen de cada categoría usa `FOTOS_CATEGORIA`, con el número de categoría como clave: `1: "/img/cat-pikachu.jpg"`. Si el valor es `null`, se muestra el emoji de la categoría. El resto de la presentación y los estilos están en `src/pages/index.astro` y `src/scripts/hemoawards.js`.
