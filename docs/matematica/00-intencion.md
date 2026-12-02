# 00 — La intención de la fórmula

> **Estado:** reconstrucción cerrada; investigación de fuentes en `04-fuentes.md`.
> **Objetivo:** entender qué quería hacer la fórmula de 2018 antes de elegir notación,
> escribir la app o redactar el libro.
>
> **Fuentes:** `legacy/2018/original.jpeg`, el video de Derivando
> (https://www.youtube.com/watch?v=YghBJcxkhPY) y `experiments/reconstruccion.mjs`.

## 1. El artefacto

En 2018 escribí a mano una fórmula inspirada en el video «¿Cuál es el siguiente número de
esta sucesión?» del canal Derivando. La nota que acompaña a la fórmula dice:

> «Esta fórmula permite postular un número cualquiera como el siguiente número de una
> sucesión, y generar una fórmula para demostrarlo.»

La fórmula manuscrita es:

\[
\beta_n=
\frac{\displaystyle\sum_{k=0}^{n-1}(-1)^k\binom{n-1}{k}\alpha_k}{(n-1)!}
\]

\[
S_m=\sum_{n=0}^{m-1}\left[\beta_n\cdot\prod_{n=1}^{m-1}(m-n)\right]
\]

La notación del papel tiene varios problemas de índices y de alcance de variables. No la
vamos a corregir a ciegas: primero queremos entender **qué quería hacer**. La imagen
original se conserva en `legacy/2018/original.jpeg`.

## 2. La idea del video

El video no pretende adivinar el siguiente término de una sucesión. Hace algo más
interesante: **elige** un siguiente término y construye un polinomio que pasa por todos
los términos dados y por el elegido.

Con el ejemplo del video, \(1,7,11\), elige \(\pi\) como siguiente. Construye:

\[
P_1(n)=1
\]

\[
P_2(n)=6(n-1)+1
\]

\[
P_3(n)=-(n-1)(n-2)+6(n-1)+1
\]

\[
P_4(n)=\frac{\pi-13}{6}(n-1)(n-2)(n-3)-(n-1)(n-2)+6(n-1)+1
\]

Cada paso añade un término que se anula en los índices anteriores. Por eso los valores
ya conseguidos no se rompen, y el coeficiente nuevo se elige para acertar en el índice
nuevo. Es la construcción de la interpolación de Newton.

## 3. La pregunta central

La fórmula del papel no es la misma que la del video. Entonces, ¿qué hace exactamente?

Hay dos lecturas coherentes, y la diferencia está en si el término elegido es una
**entrada** o una **salida**.

### Lectura C — constructor/verificador

Entran los términos conocidos \(a_1,\dots,a_k\) y un siguiente término \(L\) que tú
eliges. La fórmula devuelve \(L\) y demuestra que el polinomio pasa por ahí.

\[
a_1,\dots,a_k,\ L
\quad\longrightarrow\quad
S_{k+1}=L
\]

Es la lectura que sugiere la nota: «postular un número cualquiera como el siguiente
número… y generar una fórmula para demostrarlo». También es la que usa el video cuando
elige \(\pi\).

### Lectura P — predictor

Entran solo los términos conocidos \(a_1,\dots,a_k\). La fórmula devuelve la
**continuación polinómica natural**, es decir, el valor en \(k+1\) del polinomio que pasa
por los \(k\) términos dados.

\[
a_1,\dots,a_k
\quad\longrightarrow\quad
S_{k+1}=P_k(k+1)
\]

Es el caso especial de C en el que no eliges \(L\), sino que tomas el valor que produce el
polinomio.

## 4. Evidencia numérica

El script `experiments/reconstruccion.mjs` calcula ambas lecturas con aritmética exacta.
Con la lectura P:

| Sucesión | Lo que sugiere el patrón | P (continuación polinómica) |
|---|---|---|
| 1, 7, 11 | 13 | **13** |
| 1, 2, 4, 8 | 16 (parece duplicarse) | **15** |
| 1, 1, 2, 3, 5 (Fibonacci) | 8 | **11** |
| 2, 3, 5, 7, 11 (primos) | 13 | **22** |
| 1, 4, 9, 16 (cuadrados) | 25 | **25** |
| 3, 3, 3, 3 (constante) | 3 | **3** |
| 5, 8, 11, 14 (aritmética) | 17 | **17** |
| 2, 6, 18, 54 (geométrica) | 162 | **130** |
| 0, 1, 4, 9 | 16 | **16** |
| 1, 2, 6, 24 (factoriales) | 120 | **67** |

Con la lectura C, para cualquier \(L\) elegido, el script verifica \(S=L\). Por ejemplo,
con \(1,7,11,\pi\):

| n | β_n | ∏(i−m) | β_n · ∏(i−m) |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | −6 | −3 | 18 |
| 3 | −1 | 6 | −6 |
| 4 | (13−π)/6 | −6 | π−13 |
| | | **S_4** | **π** |

La conclusión es clara: **la fórmula no adivina la regla; construye el polinomio**. Si la
sucesión es polinómica, la lectura P acierta; si no, da otra cosa. La lectura C siempre
verifica la elección.

## 5. Relación con la construcción del video

El video construye \(P_j\) con coeficientes \(c_j\). El papel usa \(\beta_n\). La relación
es:

\[
c_n=(-1)^{n-1}\beta_n
\]

Por eso las dos fórmulas describen la misma construcción desde ángulos distintos:

- el video construye el polinomio paso a paso;
- el papel evalúa el polinomio en el último punto con una suma de diferencias.

El script verifica esta relación para el ejemplo del video y para 40 sucesiones
aleatorias.

## 6. Qué es nuevo y qué no

La fórmula es original en su forma y en el recorrido personal que la produjo. No es un
teorema nuevo para la matemática: se conecta con la interpolación de Newton y las
diferencias finitas. Esa conexión es una ventaja, no un problema:

- nos da una demostración;
- nos da tests y casos límite;
- nos permite explicar por qué funciona y cuándo falla;
- nos evita vender algo que no es.

El libro puede contar el recorrido personal y, al mismo tiempo, ser honesto: «esta es mi
forma de llegar a una idea clásica; esto es lo que hace y esto es lo que no hace».

## 7. Decisiones pendientes

1. **Lectura principal:** C, P o ambas. El usuario eligió mostrar ambas y decidir después
   de los experimentos.
2. **Notación:** pasar de la notación ambigua del papel a una notación explícita. Ver
   `03-notacion.md`.
3. **Encuadre del libro:** original en su forma + conexión con Newton. Ya decidido.
4. **Alcance del libro:** nivel divulgativo con rigor, ejercicios y apéndices.

## 8. Cómo se verifica

```bash
node experiments/reconstruccion.mjs
```

El script no tiene dependencias externas y usa fracciones exactas. Si alguna comprobación
falla, termina con código de salida 1.

La app repite esta verificación en el navegador, con tres vistas:
fórmula del papel, polinomio de Newton y construcción del video.

## 9. Investigación posterior

La fórmula es equivalente a la interpolación de Newton/Gregory–Newton, conocida desde
1687. No es un resultado nuevo. La investigación completa, con fuentes y herramientas
interactivas que ya existen, está en `04-fuentes.md`.

El foco del proyecto pasa a ser el **laboratorio de comprobación**. El libro queda en
pausa.
