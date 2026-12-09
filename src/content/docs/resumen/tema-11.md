---
title: 'Tema 11. Derivadas'
description: Resumen del tema 11 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '11. Derivadas'
  order: 11
---

## Definición

- [[tasa-de-variacion-media|Tasa de variación media]]: $\frac{f(b) - f(a)}{b - a}$, pendiente de la
  secante.
- [[derivada-en-un-punto|Derivada]]: $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$, pendiente
  de la tangente. Derivable ⇒ continua (no al revés: $|x|$ en $0$).
- [[recta-tangente|Tangente]]: $y - f(a) = f'(a)(x - a)$.
- [[funcion-derivada|Función derivada]] $f'$; derivada segunda $f''$.

## Cálculo

| [[tabla-de-derivadas\|Función]] | Derivada | Función | Derivada |
|---|---|---|---|
| $x^n$ | $n x^{n-1}$ | $\operatorname{sen} x$ | $\cos x$ |
| $e^x$ | $e^x$ | $\cos x$ | $-\operatorname{sen} x$ |
| $a^x$ | $a^x \ln a$ | $\operatorname{tg} x$ | $1 + \operatorname{tg}^2 x$ |
| $\ln x$ | $\frac{1}{x}$ | $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ |

- [[reglas-de-derivacion|Reglas]]: $(fg)' = f'g + fg'$; $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$.
- [[regla-de-la-cadena|Cadena]]: $\bigl(g(f(x))\bigr)' = g'(f(x)) \cdot f'(x)$. Ej.:
  $(e^{3x})' = 3e^{3x}$.

## Aplicaciones

- [[monotonia-y-extremos|Crecimiento]]: $f' > 0$ crece, $f' < 0$ decrece. Puntos críticos:
  $f'(x) = 0$. Máximo si $f'$ pasa de $+$ a $-$ (o $f'' < 0$); mínimo si pasa de $-$ a $+$
  (o $f'' > 0$).
- [[concavidad|Curvatura]]: $f'' > 0$ forma $\cup$; $f'' < 0$ forma $\cap$. Inflexión: $f''$ cambia
  de signo.
- [[optimizacion|Optimización]]: función de una variable → $f'(x) = 0$ → comprobar (y mirar los
  extremos del intervalo).
- [[estudio-de-una-funcion|Representar]]: dominio, cortes, simetría, asíntotas, $f'$ y $f''$.
