---
title: 'Topic 9. Exponentials and logarithms'
description: Summary of topic 9 of Mathematics for Engineering for review.
sidebar:
  label: '9. Exponentials and logarithms'
  order: 9
---

## Functions

| | [[funcion-exponencial\|Exponential]] $a^x$ | [[funcion-logaritmica\|Logarithmic]] $\log_a x$ |
|---|---|---|
| Domain | $\mathbb{R}$ | $(0, +\infty)$ |
| Range | $(0, +\infty)$ | $\mathbb{R}$ |
| Fixed point | $(0, 1)$ | $(1, 0)$ |
| Asymptote | $x$-axis (horizontal) | $y$-axis (vertical) |
| $a > 1$ | increasing, very fast | increasing, very slowly |
| $0 < a < 1$ | decreasing | decreasing |

- They are inverses: graphs symmetric about $y = x$.
- [[numero-e|The number e]] $\approx 2{,}71828$: natural base. $N(t) = N_0 e^{kt}$.
- Growth by a factor $a$ per unit of time: $C(t) = C_0 \cdot a^t$.

## Logarithms

- [[logaritmo|Logarithm]]: $\log_a x = y \iff a^y = x$. Only of positive numbers. $\log$: base $10$;
  $\ln$: base $e$. $\log_a 1 = 0$, $\log_a a = 1$.
- [[propiedades-de-los-logaritmos|Laws]]: $\log(xy) = \log x + \log y$,
  $\log \frac{x}{y} = \log x - \log y$, $\log x^n = n \log x$. Nothing for $\log(x + y)$.
- Change of base: $\log_a x = \frac{\ln x}{\ln a}$.

## Equations

- [[ecuacion-exponencial|Exponential]]: match bases; substitute $t = a^x$ (discard $t \le 0$); or
  take logarithms: $a^x = b \Rightarrow x = \frac{\ln b}{\ln a}$.
- [[ecuacion-logaritmica|Logarithmic]]: combine into one logarithm; $\log_a A = c \Rightarrow A = a^c$.
  **Check** that no argument is $\le 0$.
