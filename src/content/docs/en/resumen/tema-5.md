---
title: 'Topic 5. Matrices'
description: Summary of topic 5 of Mathematics for Engineering for review.
sidebar:
  label: '5. Matrices'
  order: 5
---

## Matrices and operations

- [[matriz|Matrix]] $m \times n$: $m$ rows and $n$ columns. Transpose $A^T$: rows into columns.
  Identity $I$: ones on the diagonal and zeros elsewhere.
- [[operaciones-con-matrices|Addition and scalar multiplication]]: entry by entry; addition only
  for the same size.
- [[producto-de-matrices|Multiplication]]: row by column. $(m \times n)(n \times p) = m \times p$.
  $AB \ne BA$ in general. $(AB)^T = B^T A^T$.

## Determinants

| Order | How |
|---|---|
| 2 | $ad - bc$ |
| 3 | [[determinante\|Sarrus]]: $aei + bfg + cdh - ceg - afh - bdi$ |
| any | [[desarrollo-por-adjuntos\|cofactors]] along the row or column with most zeros |

- Cofactor: $A_{ij} = (-1)^{i+j} M_{ij}$, signs in a chessboard.
- Zero row or proportional rows: $0$. Swapping two rows: sign changes. Adding a multiple of a row:
  no change. $|kA| = k^n |A|$, $|AB| = |A||B|$, $|A^T| = |A|$.

## Inverse and matrix equations

- [[matriz-inversa|Inverse]]: exists if and only if $|A| \ne 0$.
  $A^{-1} = \frac{1}{|A|} (\operatorname{Adj} A)^T$. For order 2:
  $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
- [[ecuacion-matricial|Matrix equation]]: $AX = B \Rightarrow X = A^{-1} B$;
  $XA = B \Rightarrow X = B A^{-1}$. Never divide; $AX + X = (A + I)X$.

## Rank and systems

- [[rango-de-una-matriz|Rank]]: nonzero rows after reduction, or order of the largest nonzero
  minor. $|A| = 0$ only says the rank is less than $n$.
- System $AX = B$; augmented matrix $A^* = (A \mid B)$.

| [[teorema-de-rouche-frobenius\|Rouché–Capelli]] | System |
|---|---|
| $\operatorname{rank} A \ne \operatorname{rank} A^*$ | inconsistent |
| $\operatorname{rank} A = \operatorname{rank} A^* = n$ | unique solution |
| $\operatorname{rank} A = \operatorname{rank} A^* < n$ | infinitely many ($n - \operatorname{rank} A$ parameters) |

- Solving: Gaussian elimination on $A^*$, $X = A^{-1} B$ or [[regla-de-cramer|Cramer]]
  ($x = \frac{|A_x|}{|A|}$, with $|A| \ne 0$).
