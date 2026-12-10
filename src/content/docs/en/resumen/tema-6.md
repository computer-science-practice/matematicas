---
title: 'Topic 6. Functions'
description: Summary of topic 6 of Mathematics for Engineering for review.
sidebar:
  label: '6. Functions'
  order: 6
---

## Function and graph

- [[funcion|Function]]: each $x$ has **exactly one** image $f(x)$. Given by a formula, a table, a
  graph or a description.
- [[grafica-de-una-funcion|Graph]]: points $(x, f(x))$. It is a function if no vertical line meets
  it twice.

## Domain and range

| Formula with… | [[dominio\|Domain]]: remove… |
|---|---|
| a denominator | the $x$ that make it zero |
| an even root | the $x$ with a negative radicand |
| a logarithm | the $x$ with argument $\le 0$ |

- [[recorrido|Range]]: values $f$ takes; read on the $y$-axis.

## Studying a function

- [[cortes-con-los-ejes|Intercepts]]: $y$-axis at $(0, f(0))$; $x$-axis by solving $f(x) = 0$.
  Between two consecutive zeros, the sign does not change.
- [[crecimiento-y-decrecimiento|Increasing]]: if it rises going right. Local maximum: from
  increasing to decreasing; minimum: the other way. Intervals in values of $x$.
- [[simetria-de-una-funcion|Symmetry]]: even if $f(-x) = f(x)$ ($y$-axis); odd if
  $f(-x) = -f(x)$ (origin). Periodic: $f(x + T) = f(x)$.

## Operations

- [[operaciones-con-funciones|Sum, product, quotient]]: point by point; common domain (and without
  the zeros of the denominator).
- [[composicion-de-funciones|Composition]]: $(g \circ f)(x) = g(f(x))$, $f$ first. Not
  commutative.
- [[funcion-inyectiva|Injective]]: different values, different images (no horizontal line cuts it
  twice). [[funcion-sobreyectiva|Surjective]] or onto: the range is the whole codomain.
  [[funcion-biyectiva|Bijective]]: both; they depend on $f\colon A \to B$.
- [[funcion-inversa|Inverse]]: solve $y = f(x)$ for $x$ and swap. Only if $f$ is injective. Graph
  symmetric about $y = x$. $f^{-1}(x) \ne \frac{1}{f(x)}$.

## Piecewise

- [[funcion-definida-a-trozos|Piecewise function]]: one formula per interval. Check the piece
  first; at the ends, filled dot if included and empty if not.
