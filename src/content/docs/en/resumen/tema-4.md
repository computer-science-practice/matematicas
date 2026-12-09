---
title: 'Topic 4. Polynomials'
description: Summary of topic 4 of Mathematics for Engineering for review.
sidebar:
  label: '4. Polynomials'
  order: 4
---

## Polynomials

- [[polinomio|Polynomial]]: $a_n x^n + \dots + a_1 x + a_0$. Degree: largest exponent with a
  coefficient $\ne 0$. Constant term: $a_0$. Value: $p(a)$.
- Write them in order from highest to lowest degree, with like terms combined.

## Operations

- [[operaciones-con-polinomios|Addition and subtraction]]: term by term of the same degree; the
  minus sign affects all the terms.
- Multiplication: every term by every term. Degree of the product = sum of the degrees.
- [[identidades-notables|Special products]] and common factors, both ways.

## Division

- [[division-de-polinomios|Division]]: $D = d \cdot C + R$, with the degree of $R$ lower than that
  of $d$. Leave a gap (coefficient $0$) for missing degrees.
- [[regla-de-ruffini|Synthetic division]] to divide by $x - a$ (for $x + 3$, $a = -3$):

$$
\begin{array}{r|rrrr}
 & 2 & -3 & 0 & 4 \\
2 & & 4 & 2 & 4 \\ \hline
 & 2 & 1 & 2 & 8
\end{array}
\qquad C(x) = 2x^2 + x + 2, \quad R = 8
$$

- [[teorema-del-resto|Remainder theorem]]: the remainder of dividing by $x - a$ is $p(a)$. Useful
  for finding unknown coefficients.

## Roots and factorisation

- [[raiz-de-un-polinomio|Root]]: $p(a) = 0 \iff (x - a)$ is a factor. Degree $n$: at most $n$
  roots. Integer roots: divisors of the constant term.
- For $ax^2 + bx + c$: $r_1 + r_2 = -\frac{b}{a}$ and $r_1 r_2 = \frac{c}{a}$.
- [[factorizacion-de-polinomios|Factorise]]: common factor → special products → quadratic →
  synthetic division. $p(x) = a_n (x - r_1) \cdots (x - r_n)$, without forgetting $a_n$.
- Polynomial with given roots and a condition: $k(x - r_1) \cdots (x - r_n)$ and solve for $k$.

## Rational expressions

- [[fraccion-algebraica|Rational expression]]: factorise numerator and denominator first.
- Cancel only factors, never terms. Add using the LCM of the denominators.
