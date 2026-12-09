---
title: 'Tema 7. Funciones polinómicas'
description: Resumen del tema 7 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '7. Funciones polinómicas'
  order: 7
---

## Rectas

| Tipo | Fórmula | Gráfica |
|---|---|---|
| [[funcion-lineal\|Lineal]] | $f(x) = mx$ | recta por el origen |
| [[funcion-afin\|Afín]] | $f(x) = mx + n$ | recta que corta al eje $Y$ en $(0, n)$ |
| Constante | $f(x) = n$ | recta horizontal |

- [[pendiente-de-una-recta|Pendiente]]: $m = \frac{y_2 - y_1}{x_2 - x_1}$. Recta por un punto:
  $y - y_1 = m(x - x_1)$.
- $m > 0$ creciente, $m < 0$ decreciente. Paralelas: misma $m$. Perpendiculares: $m \cdot m' = -1$.

## Parábolas

- [[funcion-cuadratica|Cuadrática]] $ax^2 + bx + c$: $a > 0$ hacia arriba (mínimo), $a < 0$ hacia
  abajo (máximo).
- Cortes con el eje $X$ según $\Delta = b^2 - 4ac$: dos ($> 0$), uno ($= 0$), ninguno ($< 0$).
  Corte con el eje $Y$: $(0, c)$.
- [[vertice-de-la-parabola|Vértice]]: $x_V = -\frac{b}{2a}$, $y_V = f(x_V)$. Eje de simetría
  $x = x_V$. Forma canónica $a(x - x_V)^2 + y_V$.
- Problemas de máximo o mínimo con una función cuadrática: en el vértice.

## Traslaciones

| [[transformaciones-de-funciones\|Fórmula]] | Efecto |
|---|---|
| $f(x) + k$ | sube $k$ |
| $f(x - h)$ | derecha $h$ |
| $-f(x)$ | refleja en el eje $X$ |
| $a f(x)$ | estira o aplasta en vertical |

## Grado cualquiera

- [[funcion-polinomica|Función polinómica]] de grado $n$: continua y suave, como mucho $n$ cortes
  con el eje $X$ y $n - 1$ pliegues.
- Ramas como $a_n x^n$: grado par, las dos hacia el mismo lado; impar, hacia lados opuestos. Si
  $a_n > 0$, la derecha sube.
- Esbozo: factorizar, cortes, ramas y signo entre raíces. Raíz simple: cruza el eje; raíz doble:
  lo toca.
