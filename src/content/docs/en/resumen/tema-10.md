---
title: 'Topic 10. Limits and continuity'
description: Summary of topic 10 of Mathematics for Engineering for review.
sidebar:
  label: '10. Limits and continuity'
  order: 10
---

## Limits

- [[limite|Limit]] $\lim_{x \to a} f(x) = L$: $f(x)$ approaches $L$ as $x$ approaches $a$. It does
  not depend on $f(a)$.
- [[limites-laterales|One-sided]] $a^-$ and $a^+$: the limit exists if both exist and agree.
  Essential for piecewise functions and for $\frac{k}{0}$.
- [[limites-en-el-infinito|Infinity]]: $\frac{1}{x} \to 0$; $e^x \to +\infty$ at $+\infty$ and
  $\to 0$ at $-\infty$; $\ln x \to -\infty$ at $0^+$.

## Computing

- [[calculo-de-limites|Substitute first]]. $\frac{k}{\infty} = 0$; $\frac{k}{0} = \pm\infty$
  ($k \ne 0$, sign from the one-sided limits).

| [[indeterminacion\|Indeterminate form]] | What to do |
|---|---|
| $\frac{0}{0}$ with polynomials | factorise and simplify |
| $\frac{0}{0}$ with roots | multiply by the conjugate |
| $\frac{\infty}{\infty}$ | compare degrees: larger on top $\pm\infty$; equal, ratio of coefficients; larger below $0$ |
| $\infty - \infty$ with roots | multiply and divide by the conjugate |

## Continuity

- [[continuidad|Continuous at a]]: $f(a)$ exists, the limit exists and they agree.
- Elementary functions: continuous on their domain. Study the points outside the domain and where
  the formula changes.
- Bolzano: continuous on $[a, b]$ with $f(a)$ and $f(b)$ of opposite signs ⇒ zero between $a$ and
  $b$.

| [[discontinuidad\|Discontinuity]] | Limits |
|---|---|
| removable | finite limit, but different from $f(a)$ or no $f(a)$ |
| jump | one-sided limits finite and different |
| infinite | some one-sided limit infinite |

## Asymptotes

- [[asintota|Vertical]] $x = a$: infinite one-sided limit (zeros of the denominator that do not
  cancel).
- Horizontal $y = L$: $\lim_{x \to \pm\infty} f(x) = L$.
- Oblique $y = mx + n$: $m = \lim \frac{f(x)}{x}$, $n = \lim (f(x) - mx)$. For quotients of
  polynomials, when the numerator has one degree more.
