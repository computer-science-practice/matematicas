---
title: 'Topic 3. Systems of equations'
description: Summary of topic 3 of Mathematics for Engineering for review.
sidebar:
  label: '3. Systems of equations'
  order: 3
---

## Systems

- [[sistema-de-ecuaciones|System]]: equations that hold at the same time. Solution: one value per
  unknown that makes **all** of them true. Linear: unknowns of first degree.
- Before solving, tidy up: clear denominators, unknowns on the left, numbers on the right.

## Methods for 2 × 2

| Method | What you do |
|---|---|
| [[metodo-de-sustitucion\|Substitution]] | isolate one unknown and substitute it into the other equation |
| [[metodo-de-igualacion\|Equalisation]] | isolate the same unknown in both and set them equal |
| [[metodo-de-reduccion\|Elimination]] | multiply to get opposite coefficients and add |

## Classification

| [[clasificacion-de-sistemas\|Type]] | Solutions | Lines | When solving |
|---|---|---|---|
| Consistent, determined | one | cross | all unknowns found |
| Consistent, undetermined | infinitely many (with a parameter) | coincide | $0 = 0$ and equations missing |
| Inconsistent | none | parallel | $0 = a$, $a \ne 0$ |

- More unknowns than equations (and no contradiction): undetermined, no unique answer.

## Gaussian elimination

- [[metodo-de-gauss|Gaussian elimination]]: reach echelon form with elementary operations
  (reorder, multiply by $k \ne 0$, add to an equation another one multiplied) and solve from the
  bottom up.

$$
\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}
\;\to\;
\begin{cases} x + y + z = 6 \\ -3y - z = -9 \\ -7z = -21 \end{cases}
\;\Rightarrow\; (1, 2, 3)
$$

- With a parameter: look for the value that turns an equation into $0 = 0$ (undetermined) or into
  $0 = a$ (inconsistent).

## Systems of inequalities

- [[sistema-de-inecuaciones|System of inequalities]]: solve each one and keep the
  **intersection**. $x > 2$ and $x \le 6$: $(2, 6]$.
