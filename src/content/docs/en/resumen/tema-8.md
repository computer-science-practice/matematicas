---
title: 'Topic 8. Trigonometry'
description: Summary of topic 8 of Mathematics for Engineering for review.
sidebar:
  label: '8. Trigonometry'
  order: 8
---

## Angles and ratios

- [[radian|Radians]]: $180° = \pi$ rad. Without a unit, an angle is in radians.
- [[razones-trigonometricas|Ratios]] in a right triangle: $\operatorname{sen} = \frac{\text{opposite}}{\text{hypotenuse}}$,
  $\cos = \frac{\text{adjacent}}{\text{hypotenuse}}$, $\operatorname{tg} = \frac{\text{opposite}}{\text{adjacent}}$
  ($\operatorname{sen}$ and $\operatorname{tg}$ are the Spanish names of $\sin$ and $\tan$).

| $\alpha$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\operatorname{sen}$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |

## Unit circle

- [[circunferencia-goniometrica|Circle of radius 1]]: the angle $\alpha$ gives the point
  $(\cos \alpha, \operatorname{sen} \alpha)$. Positive angles anticlockwise.
- Signs: I all $+$; II only $\operatorname{sen} +$; III only $\operatorname{tg} +$; IV only $\cos +$.
- [[identidad-fundamental-de-la-trigonometria|Pythagorean identity]]:
  $\operatorname{sen}^2 \alpha + \cos^2 \alpha = 1$, $\operatorname{tg} \alpha = \frac{\operatorname{sen} \alpha}{\cos \alpha}$.
  The quadrant gives the sign of the root.
- $\operatorname{sen}(-\alpha) = -\operatorname{sen} \alpha$, $\cos(-\alpha) = \cos \alpha$,
  $\operatorname{sen}(\pi - \alpha) = \operatorname{sen} \alpha$,
  $\operatorname{sen}\left(\alpha + \frac{\pi}{2}\right) = \cos \alpha$.

## Functions

| | Range | Period | Symmetry | Undefined at |
|---|---|---|---|---|
| [[funciones-seno-y-coseno\|Sine]] $\operatorname{sen} x$ | $[-1, 1]$ | $2\pi$ | odd | — |
| Cosine $\cos x$ | $[-1, 1]$ | $2\pi$ | even | — |
| [[funcion-tangente\|Tangent]] $\operatorname{tg} x$ | $\mathbb{R}$ | $\pi$ | odd | $\frac{\pi}{2} + k\pi$ |

- [[amplitud-y-periodo|Wave]] $A \operatorname{sen}(Bx + C) + D$: amplitude $|A|$, period
  $\frac{2\pi}{|B|}$, phase shift $-\frac{C}{B}$, centre line $y = D$, range $[D - |A|, D + |A|]$.
- [[secante-y-cosecante|Reciprocals]]: $\sec = \frac{1}{\cos}$, $\operatorname{cosec} = \frac{1}{\operatorname{sen}}$,
  $\operatorname{cotg} = \frac{1}{\operatorname{tg}}$.

## Inverses

- [[funciones-trigonometricas-inversas|Inverses]]: $\operatorname{arcsen}$ gives angles in
  $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\arccos$ in $[0, \pi]$, $\operatorname{arctg}$ in
  $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. They are not the reciprocals.
- Equations: $\operatorname{sen} x = a$ has the solutions $\operatorname{arcsen} a$ and
  $\pi - \operatorname{arcsen} a$, plus whole turns $2k\pi$.
