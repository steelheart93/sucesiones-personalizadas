# 02 — Demostraciones

> **Estado:** primera versión rigurosa (2026-12-02).
> **Objetivo:** demostrar qué hace la fórmula del papel en cada lectura, por qué se
> relaciona con la construcción del video y dónde están sus límites.
>
> **Convenio:** los términos de la sucesión se indexan desde 1: \(a_1,a_2,\dots\). La
> fórmula del papel usa \(\alpha_k=a_{k+1}\) (indexación desde 0).

## 1. Definiciones

Sea \(a_1,\dots,a_m\) una lista finita de números. Definimos las **diferencias finitas**
hacia adelante por

\[
\Delta^0 a_i=a_i,\qquad
\Delta^{r+1}a_i=\Delta^r a_{i+1}-\Delta^r a_i.
\]

Por ejemplo:

\[
\Delta a_i=a_{i+1}-a_i,\qquad
\Delta^2 a_i=a_{i+2}-2a_{i+1}+a_i.
\]

Definimos el **polinomio de Newton** asociado a \(a_1,\dots,a_m\) por

\[
P_m(x)=\sum_{j=1}^{m} c_j\prod_{i=1}^{j-1}(x-i),
\qquad
c_j=\frac{\Delta^{j-1}a_1}{(j-1)!}.
\]

El producto vacío (\(j=1\)) vale 1.

## 2. Teorema de interpolación (construcción del video)

**Teorema 1.** Dados \(m\) puntos \((1,a_1),\dots,(m,a_m)\), existe un único polinomio
\(P\) de grado a lo sumo \(m-1\) tal que \(P(i)=a_i\) para \(i=1,\dots,m\).

**Demostración constructiva.** Definimos \(P_1(x)=a_1\). Para \(j=2,\dots,m\), supongamos
construido \(P_{j-1}\) con \(P_{j-1}(i)=a_i\) para \(i=1,\dots,j-1\), y definimos

\[
P_j(x)=P_{j-1}(x)+c_j\prod_{i=1}^{j-1}(x-i),
\]

donde

\[
c_j=\frac{a_j-P_{j-1}(j)}{(j-1)!}.
\]

Para \(i=1,\dots,j-1\), el producto \(\prod_{r=1}^{j-1}(i-r)\) contiene el factor
\(i-i=0\), así que \(P_j(i)=P_{j-1}(i)=a_i\). En \(i=j\), el producto vale

\[
\prod_{r=1}^{j-1}(j-r)=(j-1)!,
\]

y por la elección de \(c_j\),

\[
P_j(j)=P_{j-1}(j)+(j-1)!\cdot\frac{a_j-P_{j-1}(j)}{(j-1)!}=a_j.
\]

Por inducción, \(P_m(i)=a_i\) para todo \(i=1,\dots,m\). Esto es exactamente la
construcción del video: cada paso añade un término que se anula en los índices
anteriores.

**Unicidad.** Si \(P\) y \(Q\) son dos polinomios de grado a lo sumo \(m-1\) que coinciden
en \(m\) puntos distintos, entonces \(P-Q\) tiene \(m\) raíces. Un polinomio no nulo de
grado a lo sumo \(m-1\) no puede tener \(m\) raíces, así que \(P-Q=0\). \(\square\)

## 3. Lema: los coeficientes son diferencias divididas

**Lema 1.** En la construcción anterior,

\[
c_j=\frac{\Delta^{j-1}a_1}{(j-1)!}.
\]

**Demostración.** Usamos la identidad de Newton hacia adelante:

\[
a_j=\sum_{r=1}^{j}\binom{j-1}{r-1}\Delta^{r-1}a_1. \tag{1}
\]

La identidad se prueba por inducción sobre \(j\). Para \(j=1\) es \(a_1=a_1\).
Supongamos que vale para \(j\). Entonces

\[
a_{j+1}=a_j+\Delta a_j
=\sum_{r=1}^{j}\binom{j-1}{r-1}\Delta^{r-1}a_1
+\sum_{r=1}^{j}\binom{j-1}{r-1}\Delta^{r}a_1.
\]

Reindexando la segunda suma con \(s=r+1\) y usando la identidad de Pascal
\(\binom{j-1}{s-1}+\binom{j-1}{s-2}=\binom{j}{s-1}\), se obtiene (1) para \(j+1\).

Ahora, por la construcción,

\[
P_{j-1}(j)=\sum_{r=1}^{j-1}c_r\prod_{i=1}^{r-1}(j-i).
\]

Si suponemos por inducción que \(c_r=\Delta^{r-1}a_1/(r-1)!\), entonces

\[
P_{j-1}(j)
=\sum_{r=1}^{j-1}\frac{\Delta^{r-1}a_1}{(r-1)!}\cdot
\frac{(j-1)!}{(j-r)!}
=\sum_{r=1}^{j-1}\binom{j-1}{r-1}\Delta^{r-1}a_1.
\]

Usando (1),

\[
a_j-P_{j-1}(j)=\Delta^{j-1}a_1.
\]

Por lo tanto,

\[
c_j=\frac{a_j-P_{j-1}(j)}{(j-1)!}
=\frac{\Delta^{j-1}a_1}{(j-1)!}.
\]

\(\square\)

## 4. Lema: la β del papel es la diferencia con signo

Recordemos la definición del papel:

\[
\beta_n=
\frac{\displaystyle\sum_{k=0}^{n-1}(-1)^k\binom{n-1}{k}\alpha_k}{(n-1)!},
\qquad \alpha_k=a_{k+1}.
\]

**Lema 2.** Para \(n=1,\dots,m\),

\[
\beta_n=(-1)^{n-1}c_n.
\]

**Demostración.** La diferencia \((n-1)\)-ésima tiene la forma

\[
\Delta^{n-1}a_1
=\sum_{k=0}^{n-1}(-1)^{n-1-k}\binom{n-1}{k}a_{k+1}.
\]

El sumatorio del papel tiene \((-1)^k\) en lugar de \((-1)^{n-1-k}\). Por lo tanto,

\[
\sum_{k=0}^{n-1}(-1)^k\binom{n-1}{k}a_{k+1}
=(-1)^{n-1}\Delta^{n-1}a_1.
\]

Dividiendo por \((n-1)!\) y usando el Lema 1:

\[
\beta_n
=(-1)^{n-1}\frac{\Delta^{n-1}a_1}{(n-1)!}
=(-1)^{n-1}c_n.
\]

\(\square\)

## 5. Teorema: la fórmula del papel verifica el término elegido

**Teorema 2 (lectura C).** Sea \(a_1,\dots,a_m\) una lista finita. Con \(\beta_n\) definida
como en el papel y

\[
S_m=\sum_{n=1}^{m}\beta_n\prod_{i=1}^{n-1}(i-m),
\]

se cumple

\[
S_m=a_m.
\]

**Demostración.** Por el Lema 2, \(\beta_n=(-1)^{n-1}c_n\). Además,

\[
\prod_{i=1}^{n-1}(i-m)
=(-1)^{n-1}\prod_{i=1}^{n-1}(m-i).
\]

Entonces

\[
\beta_n\prod_{i=1}^{n-1}(i-m)
=c_n\prod_{i=1}^{n-1}(m-i).
\]

Sumando,

\[
S_m
=\sum_{n=1}^{m}c_n\prod_{i=1}^{n-1}(m-i)
=P_m(m).
\]

Por el Teorema 1, \(P_m(m)=a_m\). \(\square\)

**Lectura.** La fórmula no calcula un término nuevo a partir de los anteriores: evalúa en
\(m\) el polinomio que pasa por los \(m\) términos, incluido el término \(a_m\) que tú
elegiste. Por eso devuelve exactamente ese término. Es una **verificación**, no una
predicción.

## 6. Corolario: la continuación polinómica natural

**Corolario 1 (lectura P).** Sean \(a_1,\dots,a_k\) conocidos y \(m=k+1\). Entonces

\[
S_m=\sum_{n=1}^{k}\beta_n\prod_{i=1}^{n-1}(i-m)
\]

es el valor en \(k+1\) del polinomio \(P_k\) que pasa por los \(k\) términos conocidos.

**Demostración.** Es el Teorema 2 aplicado a \(a_1,\dots,a_k,L\) con
\(L=P_k(k+1)\). La fórmula devuelve \(L\). \(\square\)

**Lectura.** Si no eliges \(L\), la fórmula produce la continuación polinómica. Es una
elección posible, no la única. Coincide con la regla «natural» cuando la sucesión es
polinómica de grado suficientemente bajo.

## 7. Por qué cualquier número puede ser el siguiente

Dados \(a_1,\dots,a_k\) y cualquier \(L\), el Teorema 1 aplicado a
\(a_1,\dots,a_k,L\) construye un polinomio \(P_{k+1}\) de grado a lo sumo \(k\) que pasa
por todos los puntos. Por el Teorema 2, la fórmula del papel devuelve \(L\). Por lo tanto:

> Para cualquier lista finita y cualquier \(L\), existe una fórmula polinómica que tiene
> a esa lista como primeros términos y a \(L\) como siguiente.

Esto es exactamente lo que dice la nota del papel y lo que hace el video. La fórmula no
adivina: **hace verdadera la elección**.

## 8. Límites y advertencias

1. **La elección no es una predicción.** Elegir \(L=\pi\) no significa que la sucesión
   «real» continúe con \(\pi\); significa que construimos un polinomio que pasa por
   \((k+1,\pi)\).
2. **La continuación polinómica no es la regla.** Fibonacci, primos, geométricas y
   factoriales no son polinomios de grado bajo. La lectura P da otro número (por ejemplo,
   11 en vez de 8 para Fibonacci).
3. **El grado importa.** El polinomio construido tiene grado a lo sumo \(m-1\). Si se
   permitieran grados mayores, habría infinitas continuaciones y la unicidad se perdería.
4. **Los coeficientes pueden crecer.** Para listas largas o valores grandes, los
   coeficientes \(\beta_n\) y \(c_n\) pueden crecer mucho. La app deberá mostrar fracciones
   exactas y advertir sobre la magnitud.

## 9. La notación literal del papel

La fórmula manuscrita, leída literalmente, tiene cuatro problemas:

1. **La suma empieza en \(n=0\).** \(\beta_0\) contiene \((-1)!\), que no está definida.
   La suma efectiva debe empezar en \(n=1\).
2. **El producto usa el mismo índice que la suma.** Tal como está escrito,
   \(\prod_{n=1}^{m-1}(m-n)=(m-1)!\), una constante. La lectura correcta es
   \(\prod_{i=1}^{n-1}(i-m)\).
3. **El signo.** \(\beta_n\) usa \((-1)^k\); para que el producto \((i-m)\) lo compense,
   la relación es \(c_n=(-1)^{n-1}\beta_n\). Si se usa \((m-i)\), hay que cambiar el signo.
4. **El índice \(m\).** \(S_m\) es el valor en \(m\). Si \(m\) es el número de términos,
   \(S_m=a_m\); si \(m\) es el índice del siguiente después de \(k\) términos, entonces
   \(m=k+1\). Hay que fijar el convenio.

Ninguna de estas observaciones invalida la idea; son las erratas de notación que hay que
documentar para que la fórmula sea demostrable y reproducible.

## 10. Ejemplos

### 10.1. El ejemplo del video

\[
a_1=1,\quad a_2=7,\quad a_3=11,\quad a_4=\pi.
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

La lectura P con \(1,7,11\) da \(13\), porque el polinomio de grado 2 que pasa por esos
tres puntos vale 13 en \(x=4\).

### 10.2. Fibonacci

\[
a_1=1,\ a_2=1,\ a_3=2,\ a_4=3,\ a_5=5.
\]

La lectura P da \(11\) en \(x=6\), no \(8\). El polinomio de grado 4 que pasa por los cinco
primeros Fibonacci no sigue la regla de Fibonacci; solo coincide en los cinco puntos
dados.

### 10.3. Cuadrados

\[
a_1=1,\ a_2=4,\ a_3=9,\ a_4=16.
\]

La lectura P da \(25\), porque los cuadrados son un polinomio de grado 2:
\(a_n=n^2\). Aquí la continuación polinómica coincide con la regla.

## 11. Ejercicios para el libro

1. Demostrar la identidad (1) por inducción y escribir todos los pasos.
2. Calcular \(P_4(4)\) para \(1,7,11,L\) y ver que \(P_4(4)=L\) para cualquier \(L\).
3. Probar que si \(a_n\) es un polinomio de grado \(d\), entonces
   \(\Delta^{d+1}a_n=0\) y la lectura P coincide con ese polinomio.
4. Encontrar una sucesión y un \(L\) para los que la lectura P no coincida con la regla
   «natural».
5. Explicar por qué el producto \(\prod_{i=1}^{n-1}(i-m)\) compensa el signo de \(\beta_n\).
