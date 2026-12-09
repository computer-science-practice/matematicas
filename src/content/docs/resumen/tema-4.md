---
title: 'Tema 4. Polinomios'
description: Resumen del tema 4 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '4. Polinomios'
  order: 4
---

## Polinomios

- [[polinomio|Polinomio]]: $a_n x^n + \dots + a_1 x + a_0$. Grado: mayor exponente con
  coeficiente $\ne 0$. Término independiente: $a_0$. Valor numérico: $p(a)$.
- Escribirlos ordenados de mayor a menor grado, con los términos semejantes juntos.

## Operaciones

- [[operaciones-con-polinomios|Suma y resta]]: término a término del mismo grado; el signo menos
  afecta a todos los términos.
- Producto: cada término por cada término. Grado del producto = suma de los grados.
- [[identidades-notables|Identidades notables]] y factor común, en los dos sentidos.

## División

- [[division-de-polinomios|División]]: $D = d \cdot C + R$, con grado de $R$ menor que el de $d$.
  Dejar hueco (coeficiente $0$) para los grados que faltan.
- [[regla-de-ruffini|Ruffini]] para dividir entre $x - a$ (para $x + 3$, $a = -3$):

$$
\begin{array}{r|rrrr}
 & 2 & -3 & 0 & 4 \\
2 & & 4 & 2 & 4 \\ \hline
 & 2 & 1 & 2 & 8
\end{array}
\qquad C(x) = 2x^2 + x + 2, \quad R = 8
$$

- [[teorema-del-resto|Teorema del resto]]: el resto de dividir entre $x - a$ es $p(a)$. Sirve
  para hallar coeficientes desconocidos.

## Raíces y factorización

- [[raiz-de-un-polinomio|Raíz]]: $p(a) = 0 \iff (x - a)$ es factor. Grado $n$: como mucho $n$
  raíces. Raíces enteras: divisores del término independiente.
- En $ax^2 + bx + c$: $r_1 + r_2 = -\frac{b}{a}$ y $r_1 r_2 = \frac{c}{a}$.
- [[factorizacion-de-polinomios|Factorizar]]: factor común → identidades notables → segundo grado →
  Ruffini. $p(x) = a_n (x - r_1) \cdots (x - r_n)$, sin olvidar $a_n$.
- Polinomio con raíces dadas y una condición: $k(x - r_1) \cdots (x - r_n)$ y se despeja $k$.

## Fracciones algebraicas

- [[fraccion-algebraica|Fracción algebraica]]: factorizar numerador y denominador antes de nada.
- Simplificar solo factores, nunca sumandos. Sumar con el m.c.m. de los denominadores.
