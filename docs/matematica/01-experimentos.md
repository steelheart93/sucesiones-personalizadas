# 01 — Experimentos de reconstrucción

> **Estado:** resultados de la primera tanda (2026-12-02).
> **Script:** `experiments/reconstruccion.mjs`.
> **Objetivo:** comparar las lecturas C y P, verificar la relación con el video y
> documentar por qué la notación literal del papel no funciona.

## 1. Cómo ejecutar

```bash
node experiments/reconstruccion.mjs
```

No hay dependencias externas. El script usa:

- fracciones exactas con `BigInt`;
- un valor lineal \(a+b\pi\) para representar \(\pi\) sin redondear;
- diferencias finitas y polinomios de Newton;
- 40 sucesiones aleatorias deterministas.

Si alguna comprobación falla, el proceso termina con código 1.

## 2. Convenios del experimento

Para que la fórmula del papel esté definida:

- \(\alpha_k=a_{k+1}\): el papel usa índices 0-based; nosotros usamos 1-based para la
  sucesión.
- La suma efectiva empieza en \(n=1\), porque \(\beta_0\) contiene \((-1)!\).
- El producto se lee \(\prod_{i=1}^{n-1}(i-m)\), no \(\prod_{n=1}^{m-1}(m-n)\).
- En la lectura C, \(\alpha\) incluye el término elegido \(L\) y la suma llega hasta
  \(m=\text{longitud}(\alpha)\).
- En la lectura P, \(\alpha\) solo tiene los términos conocidos y la suma llega hasta
  \(m-1\).

## 3. Ejemplo del video

\[
\alpha=[1,7,11,\pi],\qquad m=4
\]

\[
\beta_1=1,\quad \beta_2=-6,\quad \beta_3=-1,\quad
\beta_4=\frac{13-\pi}{6}
\]

\[
\prod_{i=1}^{n-1}(i-4)=1,-3,6,-6
\]

| n | β_n | ∏(i−m) | β_n · ∏(i−m) |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | −6 | −3 | 18 |
| 3 | −1 | 6 | −6 |
| 4 | (13−π)/6 | −6 | π−13 |
| | | **S_4** | **π** |

La lectura C devuelve \(\pi\). La lectura P, usando solo \(1,7,11\), devuelve \(13\).

## 4. Lectura P: continuación polinómica

| Sucesión | Patrón | P | ¿Coincide? |
|---|---|---|---|
| 1, 7, 11 | 13 | 13 | sí |
| 1, 2, 4, 8 | 16 | 15 | no |
| 1, 1, 2, 3, 5 (Fibonacci) | 8 | 11 | no |
| 2, 3, 5, 7, 11 (primos) | 13 | 22 | no |
| 1, 4, 9, 16 (cuadrados) | 25 | 25 | sí |
| 3, 3, 3, 3 (constante) | 3 | 3 | sí |
| 5, 8, 11, 14 (aritmética) | 17 | 17 | sí |
| 2, 6, 18, 54 (geométrica) | 162 | 130 | no |
| 0, 1, 4, 9 | 16 | 16 | sí |
| 1, 2, 6, 24 (factoriales) | 120 | 67 | no |

**Lectura:** P no adivina la regla que un humano tiene en la cabeza. Da la continuación
del polinomio que pasa por los datos. Coincide con la regla cuando la regla es polinómica
de grado suficientemente bajo (pares, cuadrados, aritméticas, constantes). No coincide con
Fibonacci, primos, geométricas ni factoriales.

## 5. Lectura C: verificación del término elegido

Para cada una de las diez sucesiones se eligió un \(L\) arbitrario (1003, 1004, …) y se
comprobó:

\[
S_m=L
\]

Las diez comprobaciones pasaron. Además, las 40 sucesiones aleatorias pasaron C, P y la
relación \(c_n=(-1)^{n-1}\beta_n\). Esto no es una casualidad numérica: la demostración
está en `02-demostraciones.md`.

## 6. Relación con el video

El video construye el polinomio con coeficientes:

\[
c_j=\frac{\Delta^{j-1}\alpha_0}{(j-1)!}
\]

El papel define \(\beta_j\). La relación exacta es:

\[
c_j=(-1)^{j-1}\beta_j
\]

Para el ejemplo:

| j | c_j | β_j | (−1)^(j−1) β_j |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 6 | −6 | 6 |
| 3 | −1 | −1 | −1 |
| 4 | (π−13)/6 | (13−π)/6 | (π−13)/6 |

La construcción del video y la fórmula del papel evalúan el mismo polinomio en \(m\):
\(P_m(m)=S_m\). El video lo construye; el papel lo evalúa.

## 7. Lecturas literales: por qué no funcionan

### 7.1. La suma desde \(n=0\)

\(\beta_0\) contiene \((n-1)!=(-1)!\), que no está definida. La suma del papel debe
empezar en \(n=1\). No es una corrección estética: es una condición para que la fórmula
exista.

### 7.2. El producto constante

Si se lee literalmente \(\prod_{n=1}^{m-1}(m-n)=(m-1)!\), el producto no depende de
\(n\). Para el ejemplo del video, con la convención \(\beta_0=\alpha_0\), el resultado es
\(-30\), no \(\pi\). Peor aún: esa lectura **ignora el último término** (\(\pi\)), porque
la suma solo usa \(\alpha_0,\dots,\alpha_{m-2}\). No puede verificar una elección que no
lee.

### 7.3. El producto positivo

Si se usa \(\prod_{i=1}^{n-1}(m-i)\) en lugar de \(\prod_{i=1}^{n-1}(i-m)\), los signos
se invierten y el resultado es \(-10-\pi\), no \(\pi\). El producto con \((i-m)\) es el
que compensa el signo de \(\beta_n\).

## 8. Qué aprendimos

1. La fórmula tiene una lectura coherente y demostrable: C.
2. La lectura P es un caso especial útil: la continuación polinómica.
3. La notación literal del papel tiene erratas de índices y de signo; hay que
   documentarlas, no ocultarlas.
4. La fórmula no es la del video, pero está conectada por \(c_j=(-1)^{j-1}\beta_j\).
5. El valor del proyecto no depende de que la fórmula sea «nueva»: depende de entenderla,
   demostrarla, visualizarla y explicarla bien.

## 9. Preguntas abiertas

- ¿La intención original era C, P o ambas? El usuario eligió mostrar ambas y decidir
  después.
- ¿Qué notación adoptamos para el libro y la app? Ver `03-notacion.md`.
- ¿Cómo presentamos la versión literal del papel en el libro? Probablemente como parte de
  la historia: «lo que escribí, lo que quería decir y lo que aprendí al implementarlo».
- ¿Qué sucesiones usamos como ejemplos en el laboratorio? El video, Fibonacci, primos,
  cuadrados, geométricas y alguna inventada.
