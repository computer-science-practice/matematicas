---
title: 'Tema 8. Trigonometría'
description: Resumen del tema 8 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '8. Trigonometría'
  order: 8
---

## Ángulos y razones

- [[radian|Radianes]]: $180° = \pi$ rad. Sin unidad, un ángulo está en radianes.
- [[razones-trigonometricas|Razones]] en un triángulo rectángulo: $\operatorname{sen} = \frac{\text{opuesto}}{\text{hipotenusa}}$,
  $\cos = \frac{\text{contiguo}}{\text{hipotenusa}}$, $\operatorname{tg} = \frac{\text{opuesto}}{\text{contiguo}}$.

| $\alpha$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\operatorname{sen}$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |

## Circunferencia goniométrica

- [[circunferencia-goniometrica|Circunferencia de radio 1]]: el ángulo $\alpha$ da el punto
  $(\cos \alpha, \operatorname{sen} \alpha)$. Ángulos positivos en sentido antihorario.
- Signos: I todo $+$; II solo $\operatorname{sen} +$; III solo $\operatorname{tg} +$; IV solo $\cos +$.
- [[identidad-fundamental-de-la-trigonometria|Identidad fundamental]]:
  $\operatorname{sen}^2 \alpha + \cos^2 \alpha = 1$, $\operatorname{tg} \alpha = \frac{\operatorname{sen} \alpha}{\cos \alpha}$.
  El signo de la raíz lo da el cuadrante.
- $\operatorname{sen}(-\alpha) = -\operatorname{sen} \alpha$, $\cos(-\alpha) = \cos \alpha$,
  $\operatorname{sen}(\pi - \alpha) = \operatorname{sen} \alpha$,
  $\operatorname{sen}\left(\alpha + \frac{\pi}{2}\right) = \cos \alpha$.

## Funciones

| | Recorrido | Periodo | Simetría | No existe en |
|---|---|---|---|---|
| [[funciones-seno-y-coseno\|Seno]] $\operatorname{sen} x$ | $[-1, 1]$ | $2\pi$ | impar | — |
| Coseno $\cos x$ | $[-1, 1]$ | $2\pi$ | par | — |
| [[funcion-tangente\|Tangente]] $\operatorname{tg} x$ | $\mathbb{R}$ | $\pi$ | impar | $\frac{\pi}{2} + k\pi$ |

- [[amplitud-y-periodo|Onda]] $A \operatorname{sen}(Bx + C) + D$: amplitud $|A|$, periodo
  $\frac{2\pi}{|B|}$, desfase $-\frac{C}{B}$, línea central $y = D$, recorrido $[D - |A|, D + |A|]$.
- [[secante-y-cosecante|Recíprocas]]: $\sec = \frac{1}{\cos}$, $\operatorname{cosec} = \frac{1}{\operatorname{sen}}$,
  $\operatorname{cotg} = \frac{1}{\operatorname{tg}}$.

## Inversas

- [[funciones-trigonometricas-inversas|Inversas]]: $\operatorname{arcsen}$ da ángulos de
  $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\arccos$ de $[0, \pi]$, $\operatorname{arctg}$ de
  $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. No son las recíprocas.
- Ecuaciones: $\operatorname{sen} x = a$ tiene las soluciones $\operatorname{arcsen} a$ y
  $\pi - \operatorname{arcsen} a$, más vueltas enteras $2k\pi$.
