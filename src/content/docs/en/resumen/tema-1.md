---
title: 'Topic 1. Numbers'
description: Summary of topic 1 of Mathematics for Engineering for review.
sidebar:
  label: '1. Numbers'
  order: 1
---

## The sets of numbers

$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}
$$

| Set | What it contains | Examples |
|---|---|---|
| [[numero-natural\|Natural]] $\mathbb{N}$ | Counting numbers | $1, 2, 3$ |
| [[numero-entero\|Integers]] $\mathbb{Z}$ | Naturals, $0$ and negatives | $-32, 0, 7$ |
| [[numero-racional\|Rational]] $\mathbb{Q}$ | Fractions $\frac{a}{b}$; terminating or repeating decimals | $\frac{1}{16}, 0{,}\overline{3}$ |
| [[numero-irracional\|Irrational]] | Infinite non-repeating decimals | $\sqrt{2}, \pi, \sqrt[3]{3}$ |
| [[numero-real\|Real]] $\mathbb{R}$ | Rational and irrational | all of the above |

- To classify a number, simplify it first: $\frac{-22}{-11} = 2$ is natural.

## Divisibility

- [[divisor|Divisor]]: $b$ divides $a$ if $a = b \cdot c$. Integer division: $17 = 3 \cdot 5 + 2$.
- [[numero-primo|Prime]]: only divisible by $1$ and itself. $1$ is not prime.
- [[maximo-comun-divisor|mcd]] (gcd): **common** factors with the **smallest** exponent.
- [[minimo-comun-multiplo|mcm]] (lcm): **all** factors with the **largest** exponent.
- $24 = 2^3 \cdot 3$, $90 = 2 \cdot 3^2 \cdot 5$: $\operatorname{mcd} = 6$, $\operatorname{mcm} = 360$.

## Integers

- [[valor-absoluto|Absolute value]]: distance to $0$, $\lvert -4 \rvert = 4$.
- Between negatives, the greater is the one closer to $0$: $-2 > -7$.
- Multiplying an inequality by a negative number **reverses** it.
- [[regla-de-los-signos|Rule of signs]] (product and quotient): equal $+$, different $-$.
  A negative number to an even exponent is positive; to an odd one, negative.

## Fractions

- [[fraccion-irreducible|Simplifying]]: divide numerator and denominator by their mcd. Only factors, never terms of a sum.
- [[operaciones-con-fracciones|Operations]]:

$$
\frac{a}{b} \pm \frac{c}{d} \text{ (with the mcm)} \qquad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

- Repeating decimal to fraction: $23{,}4\overline{52} = \frac{23452 - 234}{990}$.
- [[jerarquia-de-operaciones|Order of operations]]: brackets, powers and roots, $\cdot$ and $:$,
  $+$ and $-$. Careful: $-3^2 = -9$, but $(-3)^2 = 9$.

## Powers and roots

- [[potencia|Power]]: $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ (a negative exponent does not give a negative number).
- [[propiedades-de-las-potencias|Laws]] (same base):

$$
a^m a^n = a^{m+n} \quad a^m : a^n = a^{m-n} \quad (a^m)^n = a^{mn} \quad (ab)^n = a^n b^n
$$

- [[raiz|Root]]: $\sqrt[n]{a^m} = a^{m/n}$. Even index and negative radicand: not real.
- Nothing distributes over a sum: $(a + b)^2 \ne a^2 + b^2$, $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.
- [[racionalizar|Rationalising]]: multiply top and bottom by the root or by the conjugate.

$$
\frac{6}{\sqrt{6} + \sqrt{5}} = \frac{6(\sqrt{6} - \sqrt{5})}{6 - 5} = 6\sqrt{6} - 6\sqrt{5}
$$

## Line, intervals and more

- [[intervalo|Interval]]: square bracket, endpoint included; round bracket, excluded. $\infty$
  always with a round bracket. It contains infinitely many numbers, not only integers.
- [[truncamiento|Truncate]]: cut and remove the following digits. [[redondeo|Round]]: if the first
  digit removed is $5$ or more, the last one goes up; error at most half a unit of the last place.
  $\frac{2}{3} \approx 0{,}66$ truncated and $0{,}67$ rounded.
- [[error-de-una-aproximacion|Error]]: absolute $|x - a|$; relative $\frac{|x - a|}{|x|}$, as a %.
- [[notacion-cientifica|Scientific notation]]: $a \cdot 10^n$ with $1 \le \lvert a \rvert < 10$.
  $0{,}00072 = 7{,}2 \cdot 10^{-4}$.
- [[identidades-notables|Special products]]:

$$
(a \pm b)^2 = a^2 \pm 2ab + b^2 \qquad (a + b)(a - b) = a^2 - b^2
$$
