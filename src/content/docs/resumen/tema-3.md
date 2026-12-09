---
title: 'Tema 3. Sistemas de ecuaciones'
description: Resumen del tema 3 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '3. Sistemas de ecuaciones'
  order: 3
---

## Sistemas

- [[sistema-de-ecuaciones|Sistema]]: ecuaciones que se cumplen a la vez. Solución: un valor por
  incógnita que hace ciertas **todas**. Lineal: incógnitas de primer grado.
- Antes de resolver, ordenar: quitar denominadores, incógnitas a la izquierda, números a la derecha.

## Métodos para 2 × 2

| Método | Qué se hace |
|---|---|
| [[metodo-de-sustitucion\|Sustitución]] | despejar una incógnita y sustituirla en la otra ecuación |
| [[metodo-de-igualacion\|Igualación]] | despejar la misma incógnita en las dos e igualar |
| [[metodo-de-reduccion\|Reducción]] | multiplicar para tener coeficientes opuestos y sumar |

## Clasificación

| [[clasificacion-de-sistemas\|Tipo]] | Soluciones | Rectas | Al resolver |
|---|---|---|---|
| Compatible determinado | una | se cortan | se despejan todas |
| Compatible indeterminado | infinitas (con parámetro) | coinciden | $0 = 0$ y faltan ecuaciones |
| Incompatible | ninguna | paralelas | $0 = a$, $a \ne 0$ |

- Más incógnitas que ecuaciones (y sin contradicción): indeterminado, no hay respuesta única.

## Gauss

- [[metodo-de-gauss|Método de Gauss]]: escalonar con transformaciones elementales (reordenar,
  multiplicar por $k \ne 0$, sumar a una ecuación otra multiplicada) y resolver de abajo arriba.

$$
\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}
\;\to\;
\begin{cases} x + y + z = 6 \\ -3y - z = -9 \\ -7z = -21 \end{cases}
\;\Rightarrow\; (1, 2, 3)
$$

- Con parámetro: buscar el valor que convierte una ecuación en $0 = 0$ (indeterminado) o en
  $0 = a$ (incompatible).

## Sistemas de inecuaciones

- [[sistema-de-inecuaciones|Sistema de inecuaciones]]: resolver cada una y quedarse con la
  **intersección**. $x > 2$ y $x \le 6$: $(2, 6]$.
