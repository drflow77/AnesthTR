# Editor de bloqueos · EcoEstudio

Herramienta de autor para crear los simuladores de sonoanatomía de `/ecoestudio`.
Reemplaza el artifact original: cargas la ecografía, marcas las estructuras sobre la
imagen y exporta un HTML autocontenido idéntico en formato a los que ya están en
`public/EcoEstudio/`.

No forma parte del sitio: vive en `tools/`, así que nunca se despliega.

## Abrirlo

```bash
open tools/ecoestudio/editor.html
```

Es un HTML sin dependencias ni servidor — doble clic también sirve.

## Flujo para agregar un bloqueo

1. **Carga la imagen**: botón «Imagen…», arrástrala al lienzo o pégala con `Cmd+V`.
2. **Llena los datos del bloqueo** (título, H1, subtítulo, sonda, nombre del archivo).
3. **Marca cada estructura**: «+ Nueva estructura» y clic sobre la zona en la ecografía.
   - Arrastra el círculo para moverlo; el punto blanco de la esquina lo redimensiona.
   - Con una estructura seleccionada: `←↑↓→` ajusta fino (`Shift` = más rápido), `Supr` borra.
   - Escribe nombre, etiqueta, color y la explicación clínica en el panel derecho.
   - La etiqueta `PUNCION` se dibuja como anillo en vez de mancha rellena.
4. **Exportar HTML ↓** — descarga el simulador y lo mueves a `public/EcoEstudio/`.
5. **Publica la tarjeta** en [src/app/ecoestudio/page.tsx](../../src/app/ecoestudio/page.tsx):
   mueve el bloqueo de «Próximamente» a «Bloqueos disponibles» apuntando al archivo nuevo.

El proyecto se autoguarda en `localStorage`. «Guardar .json» exporta el trabajo completo
(imagen incluida) para retomarlo después o versionarlo.

## Editar un bloqueo ya publicado

«Importar simulador…» abre cualquier HTML de `public/EcoEstudio/` y recupera imagen,
metadatos y estructuras para seguir editando. Al exportar se sobrescribe con los cambios.

## Coordenadas

Cada estructura se guarda como porcentaje del tamaño de la imagen
(`cx`, `cy` = centro; `w`, `h` = ancho y alto de la elipse), así que los simuladores
siguen alineados en cualquier pantalla.

## Mantenimiento

- `template.html` — el simulador real con placeholders (`__IMG__`, `__STRUCTURES__`, …).
  Extraído de `supraclavicular-final.html`. Toca este archivo para cambiar el motor de
  **todos** los bloqueos. Los textos de las estructuras se muestran tal cual: si escribes
  HTML en la explicación, se verá como texto.
- `editor.src.html` — el editor, con `__TEMPLATE_B64__` como marcador.
- `build.mjs` — embebe la plantilla en el editor.

Después de editar la plantilla o el fuente del editor:

```bash
node tools/ecoestudio/build.mjs
```

`editor.html` es generado: no lo edites a mano.
