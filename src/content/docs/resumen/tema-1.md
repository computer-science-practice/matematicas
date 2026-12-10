---
title: 'Tema 1. Números'
description: Resumen del tema 1 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '1. Números'
  order: 1
---

## Los conjuntos de números

$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}
$$

| Conjunto | Qué contiene | Ejemplos |
|---|---|---|
| [[numero-natural\|Naturales]] $\mathbb{N}$ | Los de contar | $1, 2, 3$ |
| [[numero-entero\|Enteros]] $\mathbb{Z}$ | Naturales, $0$ y negativos | $-32, 0, 7$ |
| [[numero-racional\|Racionales]] $\mathbb{Q}$ | Fracciones $\frac{a}{b}$; decimales exactos o periódicos | $\frac{1}{16}, 0{,}\overline{3}$ |
| [[numero-irracional\|Irracionales]] | Decimales infinitos no periódicos | $\sqrt{2}, \pi, \sqrt[3]{3}$ |
| [[numero-real\|Reales]] $\mathbb{R}$ | Racionales e irracionales | todos los anteriores |

- Para clasificar un número, simplifícalo primero: $\frac{-22}{-11} = 2$ es natural.

## Divisibilidad

- [[divisor|Divisor]]: $b$ divide a $a$ si $a = b \cdot c$. División entera: $17 = 3 \cdot 5 + 2$.
- [[numero-primo|Primo]]: solo divisible por $1$ y por sí mismo. El $1$ no es primo.
- [[maximo-comun-divisor|mcd]]: factores **comunes** con el **menor** exponente.
- [[minimo-comun-multiplo|mcm]]: **todos** los factores con el **mayor** exponente.
- $24 = 2^3 \cdot 3$, $90 = 2 \cdot 3^2 \cdot 5$: $\operatorname{mcd} = 6$, $\operatorname{mcm} = 360$.

## Enteros

- [[valor-absoluto|Valor absoluto]]: distancia al $0$, $\lvert -4 \rvert = 4$.
- Entre negativos, mayor el más cercano al $0$: $-2 > -7$.
- Multiplicar una desigualdad por un negativo la **invierte**.
- [[regla-de-los-signos|Regla de los signos]] (producto y cociente): iguales $+$, distintos $-$.
  Negativo a exponente par, positivo; a impar, negativo.

## Fracciones

- [[fraccion-irreducible|Simplificar]]: dividir numerador y denominador por su mcd. Solo factores, nunca sumandos.
- [[operaciones-con-fracciones|Operaciones]]:

$$
\frac{a}{b} \pm \frac{c}{d} \text{ (con el mcm)} \qquad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

- Decimal periódico a fracción: $23{,}4\overline{52} = \frac{23452 - 234}{990}$.
- [[jerarquia-de-operaciones|Jerarquía]]: paréntesis, potencias y raíces, $\cdot$ y $:$, $+$ y $-$.
  Ojo: $-3^2 = -9$, pero $(-3)^2 = 9$.

## Potencias y raíces

- [[potencia|Potencia]]: $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ (el exponente negativo no da negativo).
- [[propiedades-de-las-potencias|Propiedades]] (misma base):

$$
a^m a^n = a^{m+n} \quad a^m : a^n = a^{m-n} \quad (a^m)^n = a^{mn} \quad (ab)^n = a^n b^n
$$

- [[raiz|Raíz]]: $\sqrt[n]{a^m} = a^{m/n}$. Índice par y radicando negativo: no es real.
- Nada se reparte en una suma: $(a + b)^2 \ne a^2 + b^2$, $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.
- [[racionalizar|Racionalizar]]: multiplicar arriba y abajo por la raíz o por el conjugado.

$$
\frac{6}{\sqrt{6} + \sqrt{5}} = \frac{6(\sqrt{6} - \sqrt{5})}{6 - 5} = 6\sqrt{6} - 6\sqrt{5}
$$

## Recta, intervalos y otros

- [[intervalo|Intervalo]]: corchete, extremo incluido; paréntesis, excluido. $\infty$ siempre con
  paréntesis. Contiene infinitos números, no solo enteros.
- [[truncamiento|Truncar]]: cortar y quitar las cifras que siguen. [[redondeo|Redondear]]: si la
  primera cifra que se quita es $5$ o más, sube la última; error como mucho media unidad del
  último orden. $\frac{2}{3} \approx 0{,}66$ truncado y $0{,}67$ redondeado.
- [[error-de-una-aproximacion|Error]]: absoluto $|x - a|$; relativo $\frac{|x - a|}{|x|}$, en %.
- [[notacion-cientifica|Notación científica]]: $a \cdot 10^n$ con $1 \le \lvert a \rvert < 10$.
  $0{,}00072 = 7{,}2 \cdot 10^{-4}$.
- [[identidades-notables|Identidades notables]]:

$$
(a \pm b)^2 = a^2 \pm 2ab + b^2 \qquad (a + b)(a - b) = a^2 - b^2
$$
