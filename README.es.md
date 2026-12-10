# Matemáticas para la Ingeniería

Asignatura de Matemáticas para la Ingeniería de **Computer Science Practice**, un proyecto con
material de refuerzo para el Grado en Ingeniería Informática. Repasa las matemáticas que se dan
por sabidas al empezar la carrera. El contenido sigue los planes de estudio de las universidades
españolas.

Web: https://computer-science-practice.github.io/matematicas/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos resueltos. |
| Conceptos | Una ficha por concepto: definiciones, propiedades, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Unos 140 por tema, de tres niveles, con pistas y corrección al momento, y un examen por tema. Desde el tema 6, también con gráficas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |

Doce temas en tres bloques: números y álgebra (números, ecuaciones e inecuaciones, sistemas de
ecuaciones, polinomios y matrices), funciones (funciones, funciones polinómicas, trigonometría,
exponenciales y logaritmos) y cálculo (límites y continuidad, derivadas e integrales).

Todo está en español y en inglés. El español es la versión de referencia.

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las fórmulas se escriben en LaTeX entre dólares (`$x^2$`, o `$$ … $$` en un bloque aparte).
La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Trabajar en local

Requiere Node.js 22.23 o posterior.

```sh
npm install
npm run dev       # servidor local con recarga automática
npm run build     # compila la web en dist/
```

## Despliegue

Cada push a `main` compila y publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
