# 03 — Propuesta de notación

> **Estado:** propuesta provisional (2026-12-02). Se aprueba después de revisar los
> experimentos y las demostraciones.
>
> **Objetivo:** pasar de la notación ambigua del papel a una notación explícita, legible
> y demostrable, sin perder la forma original de la fórmula.

## 1. Principios

1. **Índices desde 1** para los términos de la sucesión: \(a_1,a_2,\dots\). Es lo que usa
   el video y lo que entiende un lector no especializado.
2. **Un solo significado por símbolo.** No usar \(n\) a la vez como índice de suma y de
   producto.
3. **Rangos explícitos.** Toda suma y todo producto declaran desde y hasta dónde van.
4. **Distinguir términos, coeficientes y valores.** \(a_i\) es un término; \(\beta_n\) y
   \(c_n\) son coeficientes; \(P(x)\) es el polinomio; \(S_m\) es el valor de la fórmula.
5. **Conservar la forma del papel.** \(\beta_n\) se mantiene tal como está; solo se
   explicitan los índices y el producto.

## 2. Notación propuesta

### 2.1. Términos y elección

| Símbolo | Significado |
|---|---|
| \(a_1,\dots,a_k\) | términos conocidos de la sucesión |
| \(L\) | siguiente término elegido (puede ser cualquiera) |
| \(m=k+1\) | índice del término elegido |
| \(a_m=L\) | el término elegido ocupa la posición \(m\) |
| \(\alpha_j=a_{j+1}\) | notación del papel, con índice desde 0 |

Si no se elige \(L\), la lectura P toma \(L=P_k(k+1)\), la continuación polinómica.

### 2.2. La transformada del papel

\[
\beta_n=
\frac{\displaystyle\sum_{j=0}^{n-1}(-1)^j\binom{n-1}{j}\alpha_j}{(n-1)!},
\qquad n=1,\dots,m.
\]

Cambios respecto del papel:

- el índice de la suma interna se llama \(j\), no \(k\), para no confundirlo con \(k\)
  (número de términos conocidos);
- la suma externa empieza en \(n=1\), porque \(\beta_0\) no está definida;
- \(\binom{n-1}{j}\) reemplaza a \(C(n-1,j)\).

### 2.3. El producto y la fórmula

\[
S_m=
\sum_{n=1}^{m}\beta_n\prod_{i=1}^{n-1}(i-m).
\]

El producto se lee de \(i=1\) a \(n-1\). Para \(n=1\) es el producto vacío, que vale 1.

Esta es la **lectura fiel**: conserva \(\beta_n\) del papel y elige el producto que hace
que el signo de \(\beta_n\) se compense. Con ella, \(S_m=a_m\).

### 2.4. Coeficientes de Newton y polinomio

\[
c_n=(-1)^{n-1}\beta_n
\]

\[
P_m(x)=\sum_{n=1}^{m}c_n\prod_{i=1}^{n-1}(x-i)
\]

\[
S_m=P_m(m)=a_m.
\]

El video construye \(P_m\) paso a paso; el papel evalúa \(P_m\) en \(m\). La relación
\(c_n=(-1)^{n-1}\beta_n\) es el puente entre las dos formas.

### 2.5. Diferencias finitas

\[
\Delta^0a_i=a_i,\qquad
\Delta^{r+1}a_i=\Delta^ra_{i+1}-\Delta^ra_i.
\]

\[
c_n=\frac{\Delta^{n-1}a_1}{(n-1)!}.
\]

## 3. Tabla de equivalencias con el papel

| Papel | Propuesta | Comentario |
|---|---|---|
| \(\alpha_k\) | \(a_{k+1}\) | el papel indexa desde 0; la propuesta desde 1 |
| \(\beta_n\) | \(\beta_n\) | se conserva la forma |
| \(C(n-1,k)\) | \(\binom{n-1}{k}\) | notación estándar |
| \(\sum_{k=0}^{n-1}\) | \(\sum_{j=0}^{n-1}\) | evitar confusión con \(k\) |
| \(\sum_{n=0}^{m-1}\) | \(\sum_{n=1}^{m}\) | \(\beta_0\) no está definida |
| \(\prod_{n=1}^{m-1}(m-n)\) | \(\prod_{i=1}^{n-1}(i-m)\) | el producto depende de \(n\) |
| \(S_m\) | \(S_m=P_m(m)\) | el valor en el índice \(m\) |
| — | \(c_n=(-1)^{n-1}\beta_n\) | coeficiente de Newton |
| — | \(P_m(x)\) | polinomio interpolador |

## 4. Por qué esta notación

- **La fórmula sigue siendo reconocible.** \(\beta_n\) conserva su forma y su espíritu.
- **La demostración es directa.** El producto \((i-m)\) convierte \(S_m\) en \(P_m(m)\).
- **La app puede mostrar ambos caminos.** El modo papel usa \(\beta_n\); el modo video usa
  \(c_n\) y la construcción recursiva.
- **El libro puede explicar las erratas sin burlarse del papel.** La notación original se
  conserva como facsímil y se compara con la versión limpia.

## 5. Decisiones pendientes

1. ¿Usamos \(a_i\) o \(\alpha_i\) en el libro? Propuesta: \(a_i\) en la prosa y
   \(\alpha_i\) solo al citar el papel.
2. ¿Llamamos \(L\) o \(a_{k+1}\) al término elegido? Propuesta: \(L\) para enfatizar que es
   una elección; \(a_m\) en las fórmulas.
3. ¿Mostramos \(S_m\) o \(P_m(m)\)? Propuesta: ambos, con \(S_m\) como nombre del papel y
   \(P_m(m)\) como interpretación.
4. ¿La lectura principal es C o P? Propuesta: C como intención principal y P como caso
   especial; el usuario eligió mostrar ambas y decidir después.
5. ¿Cómo presentamos la versión literal? Propuesta: una sección del libro «lo que escribí,
   lo que quería decir y lo que aprendí», con la fórmula original y la versión corregida.

## 6. Ejemplo con la notación propuesta

Para \(a_1=1,\ a_2=7,\ a_3=11,\ L=\pi\):

\[
m=4,\qquad \alpha_0=1,\ \alpha_1=7,\ \alpha_2=11,\ \alpha_3=\pi.
\]

\[
\beta_1=1,\quad \beta_2=-6,\quad \beta_3=-1,\quad
\beta_4=\frac{13-\pi}{6}.
\]

\[
S_4=
1\cdot1+(-6)(-3)+(-1)(6)+\frac{13-\pi}{6}(-6)
=\pi.
\]

\[
c_1=1,\quad c_2=6,\quad c_3=-1,\quad c_4=\frac{\pi-13}{6}.
\]

\[
P_4(x)=\frac{\pi-13}{6}(x-1)(x-2)(x-3)-(x-1)(x-2)+6(x-1)+1.
\]

\[
P_4(4)=\pi.
\]

## 7. Convención para la app y el libro

- En la app, el usuario elige los términos conocidos y el siguiente \(L\).
- El modo **C** muestra \(\beta_n\), los productos \((i-m)\) y la suma \(S_m=L\).
- El modo **P** ignora \(L\), usa los términos conocidos y muestra la continuación
  polinómica.
- El modo **video** muestra la construcción recursiva \(P_j\) y los coeficientes \(c_j\).
- En el libro, la notación principal es la de este documento; la del papel aparece en un
  recuadro histórico.
