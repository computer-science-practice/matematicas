---
title: 'Tema 5. Matrices'
description: Resumen del tema 5 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '5. Matrices'
  order: 5
---

## Matrices y operaciones

- [[matriz|Matriz]] $m \times n$: $m$ filas y $n$ columnas. Traspuesta $A^T$: filas por columnas.
  Identidad $I$: unos en la diagonal y ceros fuera.
- [[operaciones-con-matrices|Suma y producto por un número]]: elemento a elemento; la suma solo
  con la misma dimensión.
- [[producto-de-matrices|Producto]]: fila por columna. $(m \times n)(n \times p) = m \times p$.
  $AB \ne BA$ en general. $(AB)^T = B^T A^T$.

## Determinantes

| Orden | Cálculo |
|---|---|
| 2 | $ad - bc$ |
| 3 | [[determinante\|Sarrus]]: $aei + bfg + cdh - ceg - afh - bdi$ |
| cualquiera | [[desarrollo-por-adjuntos\|adjuntos]] por la fila o columna con más ceros |

- Adjunto: $A_{ij} = (-1)^{i+j} M_{ij}$, signos en tablero de ajedrez.
- Fila nula o filas proporcionales: $0$. Cambiar dos filas: cambia el signo. Sumar a una fila otra
  multiplicada: no cambia. $|kA| = k^n |A|$, $|AB| = |A||B|$, $|A^T| = |A|$.

## Inversa y ecuaciones matriciales

- [[matriz-inversa|Inversa]]: existe si y solo si $|A| \ne 0$.
  $A^{-1} = \frac{1}{|A|} (\operatorname{Adj} A)^T$. En orden 2:
  $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
- [[ecuacion-matricial|Ecuación matricial]]: $AX = B \Rightarrow X = A^{-1} B$;
  $XA = B \Rightarrow X = B A^{-1}$. Nunca se divide; $AX + X = (A + I)X$.

## Rango y sistemas

- [[rango-de-una-matriz|Rango]]: filas no nulas tras escalonar, u orden del mayor menor no nulo.
  $|A| = 0$ solo dice que el rango es menor que $n$.
- Sistema $AX = B$; matriz ampliada $A^* = (A \mid B)$.

| [[teorema-de-rouche-frobenius\|Rouché-Frobenius]] | Sistema |
|---|---|
| $\operatorname{rg} A \ne \operatorname{rg} A^*$ | incompatible |
| $\operatorname{rg} A = \operatorname{rg} A^* = n$ | compatible determinado |
| $\operatorname{rg} A = \operatorname{rg} A^* < n$ | compatible indeterminado ($n - \operatorname{rg} A$ parámetros) |

- Resolver: Gauss con $A^*$, $X = A^{-1} B$ o [[regla-de-cramer|Cramer]]
  ($x = \frac{|A_x|}{|A|}$, con $|A| \ne 0$).
