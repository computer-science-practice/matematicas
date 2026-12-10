---
title: 'Tema 6. Funciones'
description: Resumen del tema 6 de Matemáticas para la Ingeniería para repasar.
sidebar:
  label: '6. Funciones'
  order: 6
---

## Función y gráfica

- [[funcion|Función]]: a cada $x$ le corresponde **una sola** imagen $f(x)$. Se da con una
  fórmula, una tabla, una gráfica o un enunciado.
- [[grafica-de-una-funcion|Gráfica]]: puntos $(x, f(x))$. Es función si ninguna recta vertical la
  corta dos veces.

## Dominio y recorrido

| Fórmula con… | [[dominio\|Dominio]]: quitar… |
|---|---|
| denominador | los $x$ que lo anulan |
| raíz de índice par | los $x$ con radicando negativo |
| logaritmo | los $x$ con argumento $\le 0$ |

- [[recorrido|Recorrido]]: valores que toma $f$; se lee en el eje $Y$.

## Estudio de una función

- [[cortes-con-los-ejes|Cortes]]: eje $Y$ en $(0, f(0))$; eje $X$ resolviendo $f(x) = 0$. Entre dos
  ceros seguidos, el signo no cambia.
- [[crecimiento-y-decrecimiento|Crecimiento]]: creciente si sube al ir a la derecha. Máximo
  relativo: de crecer a decrecer; mínimo: al revés. Intervalos en valores de $x$.
- [[simetria-de-una-funcion|Simetría]]: par si $f(-x) = f(x)$ (eje $Y$); impar si
  $f(-x) = -f(x)$ (origen). Periódica: $f(x + T) = f(x)$.

## Operaciones

- [[operaciones-con-funciones|Suma, producto, cociente]]: punto a punto; dominio común (y sin los
  ceros del denominador).
- [[composicion-de-funciones|Composición]]: $(g \circ f)(x) = g(f(x))$, primero $f$. No es
  conmutativa.
- [[funcion-inyectiva|Inyectiva]]: valores distintos, imágenes distintas (ninguna recta horizontal
  la corta dos veces). [[funcion-sobreyectiva|Sobreyectiva]] o exhaustiva: el recorrido es todo el
  conjunto de llegada. [[funcion-biyectiva|Biyectiva]]: las dos cosas; dependen de $f\colon A \to B$.
- [[funcion-inversa|Inversa]]: despejar $x$ en $y = f(x)$ e intercambiar. Solo si $f$ es inyectiva.
  Gráfica simétrica respecto de $y = x$. $f^{-1}(x) \ne \frac{1}{f(x)}$.

## A trozos

- [[funcion-definida-a-trozos|Función a trozos]]: una fórmula por intervalo. Primero se mira el
  trozo; en los extremos, punto lleno si pertenece y vacío si no.
