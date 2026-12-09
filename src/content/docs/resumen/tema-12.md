---
title: 'Tema 12. Integrales'
description: Resumen del tema 12 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '12. Integrales'
  order: 12
---

## Integral indefinida

- [[primitiva|Primitiva]]: $F' = f$. $\int f(x)\,dx = F(x) + C$. Se comprueba derivando.

| [[tabla-de-integrales\|Inmediata]] | Resultado |
|---|---|
| $\int x^n\,dx$ ($n \ne -1$) | $\frac{x^{n+1}}{n + 1} + C$ |
| $\int \frac{1}{x}\,dx$ | $\ln \lvert x \rvert + C$ |
| $\int e^x\,dx$ | $e^x + C$ |
| $\int \operatorname{sen} x\,dx$ | $-\cos x + C$ |
| $\int \cos x\,dx$ | $\operatorname{sen} x + C$ |
| $\int \frac{1}{1 + x^2}\,dx$ | $\operatorname{arctg} x + C$ |

- Lineal: sumas por separado y los números fuera. Sin regla para productos.
- [[integracion-por-sustitucion|Sustitución]]: $u = g(x)$, $du = g'(x)\,dx$; cuando aparece una
  función y su derivada. Formas generales: $\int \frac{f'}{f} = \ln \lvert f \rvert$,
  $\int e^f f' = e^f$.
- [[integracion-por-partes|Por partes]]: $\int u\,dv = uv - \int v\,du$. $u$: polinomio o logaritmo;
  $dv$: exponencial, seno, coseno.

## Integral definida

- [[integral-definida|Integral definida]] $\int_a^b f(x)\,dx$: área con signo (por debajo del eje,
  resta). Es un número.
- [[regla-de-barrow|Barrow]]: $\int_a^b f(x)\,dx = F(b) - F(a)$.

## Aplicaciones

- [[area-con-integrales|Área]] con el eje $X$: partir en los cortes con el eje y sumar valores
  absolutos.
- Entre dos curvas: $\int_a^b (\text{arriba} - \text{abajo})\,dx$, entre los puntos de corte.
- [[volumen-de-revolucion|Volumen de revolución]] alrededor del eje $X$: $V = \pi \int_a^b f(x)^2\,dx$.
