---
title: 'Tema 10. Límites y continuidad'
description: Resumen del tema 10 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '10. Límites y continuidad'
  order: 10
---

## Límites

- [[limite|Límite]] $\lim_{x \to a} f(x) = L$: $f(x)$ se acerca a $L$ al acercarse $x$ a $a$. No
  depende de $f(a)$.
- [[limites-laterales|Laterales]] $a^-$ y $a^+$: el límite existe si los dos existen y coinciden.
  Imprescindibles en funciones a trozos y en $\frac{k}{0}$.
- [[limites-en-el-infinito|Infinito]]: $\frac{1}{x} \to 0$; $e^x \to +\infty$ en $+\infty$ y
  $\to 0$ en $-\infty$; $\ln x \to -\infty$ en $0^+$.

## Cálculo

- [[calculo-de-limites|Primero, sustituir]]. $\frac{k}{\infty} = 0$; $\frac{k}{0} = \pm\infty$
  ($k \ne 0$, signo con los laterales).

| [[indeterminacion\|Indeterminación]] | Qué hacer |
|---|---|
| $\frac{0}{0}$ con polinomios | factorizar y simplificar |
| $\frac{0}{0}$ con raíces | multiplicar por el conjugado |
| $\frac{\infty}{\infty}$ | comparar grados: mayor arriba $\pm\infty$; iguales, cociente de coeficientes; mayor abajo $0$ |
| $\infty - \infty$ con raíces | multiplicar y dividir por el conjugado |

## Continuidad

- [[continuidad|Continua en a]]: existe $f(a)$, existe el límite y coinciden.
- Elementales: continuas en su dominio. Estudiar los puntos fuera del dominio y donde cambia la
  fórmula.
- Bolzano: continua en $[a, b]$ con $f(a)$ y $f(b)$ de signos distintos ⇒ se anula entre $a$ y $b$.

| [[discontinuidad\|Discontinuidad]] | Límites |
|---|---|
| evitable | límite finito, pero distinto de $f(a)$ o sin $f(a)$ |
| de salto | laterales finitos y distintos |
| asintótica | algún lateral infinito |

## Asíntotas

- [[asintota|Vertical]] $x = a$: límite lateral infinito (ceros del denominador que no se
  simplifican).
- Horizontal $y = L$: $\lim_{x \to \pm\infty} f(x) = L$.
- Oblicua $y = mx + n$: $m = \lim \frac{f(x)}{x}$, $n = \lim (f(x) - mx)$. En cocientes de
  polinomios, cuando el numerador tiene un grado más.
