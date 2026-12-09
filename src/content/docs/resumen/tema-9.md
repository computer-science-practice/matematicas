---
title: 'Tema 9. Exponenciales y logaritmos'
description: Resumen del tema 9 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '9. Exponenciales y logaritmos'
  order: 9
---

## Funciones

| | [[funcion-exponencial\|Exponencial]] $a^x$ | [[funcion-logaritmica\|Logarítmica]] $\log_a x$ |
|---|---|---|
| Dominio | $\mathbb{R}$ | $(0, +\infty)$ |
| Recorrido | $(0, +\infty)$ | $\mathbb{R}$ |
| Punto fijo | $(0, 1)$ | $(1, 0)$ |
| Asíntota | eje $X$ (horizontal) | eje $Y$ (vertical) |
| $a > 1$ | creciente, muy deprisa | creciente, muy despacio |
| $0 < a < 1$ | decreciente | decreciente |

- Son inversas: gráficas simétricas respecto de $y = x$.
- [[numero-e|Número e]] $\approx 2{,}71828$: base natural. $N(t) = N_0 e^{kt}$.
- Crecimiento por un factor $a$ en cada unidad de tiempo: $C(t) = C_0 \cdot a^t$.

## Logaritmos

- [[logaritmo|Logaritmo]]: $\log_a x = y \iff a^y = x$. Solo de números positivos. $\log$: base
  $10$; $\ln$: base $e$. $\log_a 1 = 0$, $\log_a a = 1$.
- [[propiedades-de-los-logaritmos|Propiedades]]: $\log(xy) = \log x + \log y$,
  $\log \frac{x}{y} = \log x - \log y$, $\log x^n = n \log x$. Nada para $\log(x + y)$.
- Cambio de base: $\log_a x = \frac{\ln x}{\ln a}$.

## Ecuaciones

- [[ecuacion-exponencial|Exponenciales]]: igualar bases; cambio $t = a^x$ (descartar $t \le 0$);
  o tomar logaritmos: $a^x = b \Rightarrow x = \frac{\ln b}{\ln a}$.
- [[ecuacion-logaritmica|Logarítmicas]]: juntar en un logaritmo; $\log_a A = c \Rightarrow A = a^c$.
  **Comprobar** que ningún argumento queda $\le 0$.
