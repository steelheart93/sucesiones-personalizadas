# 04 — Fuentes y estado de la investigación

> **Pregunta:** ¿la fórmula de 2018 es nueva?
> **Respuesta corta:** no. Es una forma equivalente de la interpolación de Newton
> (también llamada Gregory–Newton), conocida desde el siglo XVII.
>
> **Fecha:** 2026-12-02.

## 1. Qué se encontró

La fórmula del papel, leída como

\[
S_m=\sum_{n=1}^{m}\beta_n\prod_{i=1}^{n-1}(i-m),
\qquad
\beta_n=\frac{\sum_{j=0}^{n-1}(-1)^j\binom{n-1}{j}\alpha_j}{(n-1)!},
\]

es una manera de escribir la evaluación del polinomio de Newton en \(m\). La
relación con los coeficientes de Newton es

\[
\beta_n=(-1)^{n-1}c_n,
\qquad
c_n=\frac{\Delta^{n-1}a_1}{(n-1)!}.
\]

El «truco» de elegir cualquier siguiente término es el teorema de interpolación
polinómica: dados \(m\) puntos con abscisas distintas, existe un único polinomio de
grado a lo sumo \(m-1\) que pasa por ellos. Si se agrega el término elegido, se
interpola un punto más.

## 2. Fuentes

| Fuente | Qué muestra |
|---|---|
| [MathWorld — Newton's Forward Difference Formula](https://mathworld.wolfram.com/NewtonsForwardDifferenceFormula.html) | La fórmula de diferencias hacia adelante y su polinomio de interpolación. |
| [Wikipedia — Finite difference](https://en.wikipedia.org/wiki/Finite_difference) | La serie de Newton y la fórmula de Gregory–Newton, publicada en los *Principia* de Newton (1687). |
| [LibreTexts — Finite Difference Calculus](https://math.libretexts.org/Courses/Mount_Royal_University/Mathematical_Reasoning/3%3A_Number_Patterns/3.4%3A_Finite_Difference_Calculus) | La identidad \(a_n=\sum_{k=0}^{n}\binom{n}{k}\Delta^k a_0\). |
| [ThatsMaths — What's the Next Number?](https://thatsmaths.com/2022/11/24/whats-the-next-number/) | La construcción de un polinomio que pasa por los datos y por un valor arbitrario; cita a Linderholm (1971). |
| [Donald L. White — When Every Answer is Correct](https://www.math.kent.edu/~white/papers/pattern.pdf) | Demuestra que cualquier número puede ser el siguiente término de una sucesión finita usando interpolación polinómica. |
| [MathOverflow — continuaciones de una sucesión finita](https://mathoverflow.net/questions/4442/) | Hay incontables formas de continuar una sucesión finita; el polinomio de grado mínimo es solo una. |
| [StackExchange — What's wrong with asking for the next term?](https://math.meta.stackexchange.com/questions/28409/whats-wrong-with-asking-for-the-next-term-in-a-sequence) | Explica la ambigüedad del «siguiente término» y el papel de la interpolación. |

## 3. Herramientas interactivas que ya existen

- [Virtual Tools — Polynomial Interpolation](https://virt.tools/tools/polynomial-interpolation/)
- [Dataescher — Newton Curve Fitter](https://dataescher.com/apps/newton-curve-fit/)
- [GeoGebra — Interpolación polinomial de Newton](https://www.geogebra.org/m/T8xTKxSt)
- [Interactive Educational Modules — Newton Interpolation](https://heath.web.engr.illinois.edu/iem/interpolation/nwtnntrp/)
- Calculadoras de sucesiones como Mathovia, iuCalc o ToolSorcerer.

No encontré una app con exactamente la fórmula \(\beta\), el modo «elige el siguiente» y
la verificación triple que propone este proyecto. Eso no convierte la matemática en
nueva; sí puede ser un diferencial de **presentación y experiencia**.

## 4. Qué es original en este proyecto

- La **forma personal** de escribir la fórmula, con \(\beta_n\) y el producto
  \(\prod(i-m)\).
- El **recorrido**: una fórmula manuscrita de 2018, inspirada en un video, reelaborada
  años después.
- El **laboratorio interactivo** que muestra tres caminos y los compara:
  1. la fórmula del papel;
  2. el polinomio de Newton;
  3. la construcción recursiva del video.
- La **explicación honesta** de qué hace y qué no hace la fórmula.

## 5. Qué no se debe afirmar

- Que la fórmula es un **teorema nuevo**.
- Que **nadie** ha hecho algo parecido.
- Que la fórmula **predice** la regla de una sucesión.
- Que la continuación polinómica es la única continuación válida.

La fórmula es correcta y demostrable, pero su contenido matemático es clásico. El
proyecto gana credibilidad cuando lo dice.

## 6. Encuadre recomendado

> **Sucesiones personalizadas** es un laboratorio interactivo para entender por qué
> cualquier número puede ser el siguiente de una sucesión finita, y para verificar una
> forma personal de la interpolación de Newton.

El libro queda en pausa. Si se retoma, debe ser un ensayo sobre el problema del
siguiente número y el recorrido personal, no un tratado de una fórmula nueva.
