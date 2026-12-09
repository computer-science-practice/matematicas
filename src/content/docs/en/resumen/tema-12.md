---
title: 'Topic 12. Integrals'
description: Summary of topic 12 of Mathematics for Engineering for review.
sidebar:
  label: '12. Integrals'
  order: 12
---

## Indefinite integral

- [[primitiva|Antiderivative]]: $F' = f$. $\int f(x)\,dx = F(x) + C$. Check by differentiating.

| [[tabla-de-integrales\|Basic integral]] | Result |
|---|---|
| $\int x^n\,dx$ ($n \ne -1$) | $\frac{x^{n+1}}{n + 1} + C$ |
| $\int \frac{1}{x}\,dx$ | $\ln \lvert x \rvert + C$ |
| $\int e^x\,dx$ | $e^x + C$ |
| $\int \operatorname{sen} x\,dx$ | $-\cos x + C$ |
| $\int \cos x\,dx$ | $\operatorname{sen} x + C$ |
| $\int \frac{1}{1 + x^2}\,dx$ | $\operatorname{arctg} x + C$ |

- Linear: sums separately and constants outside. No rule for products.
- [[integracion-por-sustitucion|Substitution]]: $u = g(x)$, $du = g'(x)\,dx$; when a function and
  its derivative appear. General forms: $\int \frac{f'}{f} = \ln \lvert f \rvert$,
  $\int e^f f' = e^f$.
- [[integracion-por-partes|By parts]]: $\int u\,dv = uv - \int v\,du$. $u$: polynomial or logarithm;
  $dv$: exponential, sine, cosine.

## Definite integral

- [[integral-definida|Definite integral]] $\int_a^b f(x)\,dx$: signed area (below the axis, it
  subtracts). It is a number.
- [[regla-de-barrow|Fundamental theorem]]: $\int_a^b f(x)\,dx = F(b) - F(a)$.

## Applications

- [[area-con-integrales|Area]] with the $x$-axis: split at the $x$-intercepts and add absolute
  values.
- Between two curves: $\int_a^b (\text{upper} - \text{lower})\,dx$, between the intersection points.
- [[volumen-de-revolucion|Volume of revolution]] about the $x$-axis: $V = \pi \int_a^b f(x)^2\,dx$.
