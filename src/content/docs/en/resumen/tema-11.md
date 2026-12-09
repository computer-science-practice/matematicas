---
title: 'Topic 11. Derivatives'
description: Summary of topic 11 of Mathematics for Engineering for review.
sidebar:
  label: '11. Derivatives'
  order: 11
---

## Definition

- [[tasa-de-variacion-media|Average rate of change]]: $\frac{f(b) - f(a)}{b - a}$, slope of the
  secant.
- [[derivada-en-un-punto|Derivative]]: $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$, slope of
  the tangent. Differentiable ⇒ continuous (not conversely: $|x|$ at $0$).
- [[recta-tangente|Tangent]]: $y - f(a) = f'(a)(x - a)$.
- [[funcion-derivada|Derivative function]] $f'$; second derivative $f''$.

## Computing

| [[tabla-de-derivadas\|Function]] | Derivative | Function | Derivative |
|---|---|---|---|
| $x^n$ | $n x^{n-1}$ | $\operatorname{sen} x$ | $\cos x$ |
| $e^x$ | $e^x$ | $\cos x$ | $-\operatorname{sen} x$ |
| $a^x$ | $a^x \ln a$ | $\operatorname{tg} x$ | $1 + \operatorname{tg}^2 x$ |
| $\ln x$ | $\frac{1}{x}$ | $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ |

- [[reglas-de-derivacion|Rules]]: $(fg)' = f'g + fg'$; $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$.
- [[regla-de-la-cadena|Chain rule]]: $\bigl(g(f(x))\bigr)' = g'(f(x)) \cdot f'(x)$. E.g.
  $(e^{3x})' = 3e^{3x}$.

## Applications

- [[monotonia-y-extremos|Increasing]]: $f' > 0$ increases, $f' < 0$ decreases. Critical points:
  $f'(x) = 0$. Maximum if $f'$ goes from $+$ to $-$ (or $f'' < 0$); minimum if from $-$ to $+$
  (or $f'' > 0$).
- [[concavidad|Concavity]]: $f'' > 0$ $\cup$ shape; $f'' < 0$ $\cap$ shape. Inflection: $f''$
  changes sign.
- [[optimizacion|Optimisation]]: function of one variable → $f'(x) = 0$ → check (and look at the
  ends of the interval).
- [[estudio-de-una-funcion|Sketching]]: domain, intercepts, symmetry, asymptotes, $f'$ and $f''$.
