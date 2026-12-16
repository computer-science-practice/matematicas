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
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Doce temas en tres bloques:

**Números y álgebra**

1. [Números](https://computer-science-practice.github.io/matematicas/temario/tema-1/)
2. [Ecuaciones e inecuaciones](https://computer-science-practice.github.io/matematicas/temario/tema-2/)
3. [Sistemas de ecuaciones](https://computer-science-practice.github.io/matematicas/temario/tema-3/)
4. [Polinomios](https://computer-science-practice.github.io/matematicas/temario/tema-4/)
5. [Matrices](https://computer-science-practice.github.io/matematicas/temario/tema-5/)

**Funciones**

6. [Funciones](https://computer-science-practice.github.io/matematicas/temario/tema-6/)
7. [Funciones polinómicas](https://computer-science-practice.github.io/matematicas/temario/tema-7/)
8. [Trigonometría](https://computer-science-practice.github.io/matematicas/temario/tema-8/)
9. [Exponenciales y logaritmos](https://computer-science-practice.github.io/matematicas/temario/tema-9/)

**Cálculo**

10. [Límites y continuidad](https://computer-science-practice.github.io/matematicas/temario/tema-10/)
11. [Derivadas](https://computer-science-practice.github.io/matematicas/temario/tema-11/)
12. [Integrales](https://computer-science-practice.github.io/matematicas/temario/tema-12/)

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

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
