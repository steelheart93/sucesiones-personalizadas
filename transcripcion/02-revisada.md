# Transcripción revisada — «¿Cuál es el siguiente número de esta sucesión?»

> **Qué es:** una versión limpia y corregida de los subtítulos automáticos del video de
> Derivando. No es una transcripción literal palabra por palabra: se eliminaron muletillas
> y repeticiones, y se corrigió la notación matemática. El texto literal está en
> `01-asr.md`.
>
> **Video:** https://www.youtube.com/watch?v=YghBJcxkhPY
> **Canal:** Derivando (Eduardo Sáenz de Cabezón), 2018.
>
> Las marcas `[?]` señalan pasajes donde el audio o el ASR no permiten asegurar una
> palabra; las fórmulas se reconstruyeron con el contexto matemático.

## Introducción (00:00–02:04)

**[00:00]** Solamente es matemáticas. Seguro que alguna vez os habéis encontrado con
preguntas de esas de «bueno, pues hoy…». Hoy vamos a hablar de sucesiones y te voy a
contar un increíble truco matemático para resolverlas todas a la vez. Prepárate, que el
vídeo de hoy…

**[00:18]** [Música]

**[00:24]** Normalmente, en estos problemas te dan unos cuantos numeritos, uno detrás del
otro, y te plantean dos tipos de preguntas: o bien te piden cuál es el siguiente —o los
siguientes— números, o bien te piden la fórmula que sigue la sucesión. Por supuesto, si
tienes la fórmula puedes dar el siguiente número y todos los demás. Esas fórmulas son muy
valiosas en matemáticas; dominar las sucesiones es todo un arte. Hay miles de sucesiones:
algunas importantísimas, otras famosas, curiosas o difíciles.

**[00:50]** Si quieres jugar con sucesiones, tienes que ir a esta maravillosa web: la
Enciclopedia Online de Sucesiones Enteras (OEIS). Por aquí os dejo el enlace. Tú pones
los primeros números de una sucesión, la que sea, como si es inventada, y te dice lo que
se sabe sobre esa sucesión. En serio, está genial.

**[01:05]** Bueno, vamos a ver si sabes identificar algunas sucesiones famosas.

**[01:10]** \(0, 2, 4, 6, 8, 10, 12, \ldots\): estos son los números pares, y la fórmula
del n-ésimo número par es \(2n\).

**[01:21]** \(2, 3, 5, 7, 11, 13, \ldots\): efectivamente, esos son los primeros números
primos. Lo chulo de estas sucesiones es que es muy costoso saber cuál es el siguiente
número cuando son grandes, y para los primos no hay una fórmula conocida. Encontrar una
sería la bomba.

**[01:37]** \(1, 1, 2, 3, 5, 8, 13, \ldots\): es la famosa sucesión de Fibonacci, donde el
término n-ésimo se obtiene sumando los dos anteriores. Por cierto, para esta sí hay una
fórmula, que expliqué en otro vídeo. Es muy famosa; si no la conoces, trata de descubrir
el siguiente término sin buscarlo en internet, que le quita toda la gracia.

**[01:55]** \(1, 11, 21, 1211, 111221, 312211, \ldots\): esta es la sucesión «look-and-say»
[?]. Vale, pues vamos al lío.

## El truco (02:04–03:01)

**[02:04]** Supongamos que te dan unos números a lo loco y luego te piden el siguiente, o
los siguientes, o la fórmula. Bueno, pues te den los números que te den, puedes decir que
el siguiente número es cualquiera, y llevarás razón, y lo podrás demostrar. Como si
quieres decir que el siguiente es \(\pi\): tranquilo, que será verdad.

**[02:22]** Podrás dar la fórmula de una sucesión que tenga como primeros términos los
números que te han dado y como siguiente el que tú quieras.

**[02:30]** Voy a explicarte este truco con un ejemplo. Imagina que te dan estos números:
\(1, 7, 11\), y te preguntan cuál es el siguiente. Vale, pues yo digo que es \(\pi\) y me
quedo tan ancho. Encima te construyo una sucesión cuyos primeros términos son exactamente
\(1, 7, 11, \pi\), y te doy la fórmula. Lo voy a hacer paso a paso.

## Paso 1: una sucesión que empiece por 1 (03:01–03:09)

**[03:01]** El primer paso: una sucesión cuyo primer término sea \(1\), y los demás, lo
que sea. Por ejemplo, la que tiene por fórmula \(a_n = 1\): una sucesión donde todos los
términos son unos. Cumple con lo que queríamos. Es simple, pero aburrida.

## Paso 2: que empiece por 1 y 7 (03:09–03:47)

**[03:09]** Segundo paso: vamos a buscar una sucesión cuyo primer término sea \(1\) y el
segundo \(7\), los dos primeros números que me han dado, y los demás, lo que sea. Pues
mira, como la que tiene de fórmula

\[
a_n = 6(n-1)+1.
\]

Sé que suena raro, pero funciona: si sustituyes \(n\) por \(1\), obtienes \(1\), el primer
término que buscábamos; y si sustituyes \(n\) por \(2\), tienes \(7\), exactamente el
segundo término.

**[03:24]** La fórmula general: si te dan los números \(x\) e \(y\), una sucesión que
tiene a \(x\) como primer término y a \(y\) como segundo término es

\[
a_n = (y-x)(n-1)+x.
\]

Compruébalo: sustituyes \(n\) por \(1\) y da \(x\); sustituyes \(n\) por \(2\) y da \(y\).
Funciona para los dos primeros. Pero si \(n=3\), nuestra fórmula da \(13\), y nosotros
estamos en el segundo paso.

## Paso 3: que empiece por 1, 7 y 11 (03:47–05:47)

**[03:47]** Tercer paso: una sucesión cuyo primer término sea \(1\), el segundo \(7\) y el
tercero \(11\). La fórmula es

\[
a_n = -(n-1)(n-2)+6(n-1)+1.
\]

**[03:59]** Comprobemos: si \(n=1\), el primer sumando se anula y queda \(1\); si \(n=2\),
también se anula y queda \(7\); si \(n=3\), queda \(-(2)(1)+6(2)+1=-2+12+1=11\). Hace
justo lo que queríamos. Lo que pasa es que si \(n=4\), da \(13\), y nosotros queremos
\(\pi\). Pero entonces podemos construir el paso siguiente, que es el que queremos. Claro
que sí.

**[04:17]** A partir de aquí la cosa se va a poner difícil, pero espero que puedas
seguir. Para explicar el método, vamos a reconstruir la tercera fórmula con una incógnita
\(x\):

\[
a_n = x(n-1)(n-2)+6(n-1)+1.
\]

**[04:40]** Esto de aquí es exactamente la fórmula del segundo paso,
\(6(n-1)+1\). ¿Es casualidad? No, no es casualidad: queremos que, cuando \(n\) valga
\(1\) y cuando valga \(2\), la fórmula nueva valga lo mismo que la del segundo paso.
Cuando \(n=1\), la parte \(x(n-1)(n-2)\) se hace \(0\) y nos queda el segundo paso;
cuando \(n=2\), esta parte también se hace \(0\) y nos queda el segundo paso.

**[05:01]** Así que para el tercer paso solo nos hace falta hallar esa \(x\). Para que
esto valga en el tercer paso, yo sé que en el tercer paso la fórmula tiene que valer
\(11\). Y \(11\) tiene que ser igual a… cuando sustituyo aquí por \(3\): \(3-1=2\),
\(3-2=1\), pues me va a quedar \(2x\) más lo que valga el segundo paso para \(n=3\). Lo
que valía el segundo paso para \(n=3\) hemos quedado que era \(13\).

**[05:28]** Muy bien, pues ahora voy a calcular el valor de \(x\): pasando al otro lado,

\[
11 = 2x + 13 \quad\Longrightarrow\quad 2x = 11-13 = -2 \quad\Longrightarrow\quad x=-1.
\]

Como teníamos en la fórmula del tercer paso.

## Paso 4: que empiece por 1, 7, 11 y π (05:47–06:54)

**[05:47]** Ahora vamos a construir la fórmula que queremos, la del cuarto paso. Vamos a
poner

\[
a_n = x(n-1)(n-2)(n-3) - (n-1)(n-2)+6(n-1)+1.
\]

**[06:05]** La fórmula del tercer paso era
\(-(n-1)(n-2)+6(n-1)+1\), y esto queremos que valga \(\pi\) cuando \(n=4\). Así que vamos
a tratar de hallar la \(x\) para que esto valga \(\pi\).

**[06:22]** \(\pi\) será igual a la primera parte: \((4-1)(4-2)(4-3)=3\cdot2\cdot1=6\),
eso es \(6x\), y la segunda parte será el valor de la fórmula del tercer paso cuando
\(n=4\), y esto es \(13\). Lo podéis calcular; no lo voy a hacer yo todo. Vale, pues
entonces

\[
\pi = 6x + 13 \quad\Longrightarrow\quad x = \frac{\pi-13}{6}.
\]

**[06:54]** Bueno, pues ya está: ya tenemos la fórmula que queríamos. La fórmula del
cuarto paso es

\[
\boxed{
a_n = \frac{\pi-13}{6}(n-1)(n-2)(n-3)
      -(n-1)(n-2)+6(n-1)+1
}
\]

## Comprobación y patrón (06:54–07:42)

**[06:54]** Esta fórmula va a dar exactamente la sucesión que queríamos. Comprueba:
para \(n=1\), vale \(1\); para \(n=2\), vale \(7\); para \(n=3\), vale \(11\); y para
\(n=4\), vale \(\pi\). Y hala, ya tengo una sucesión cuyos primeros términos son
\(1, 7, 11, \pi\).

**[07:30]** Si te fijas, la fórmula es siempre un trozo nuevo más la fórmula anterior, y
el trozo nuevo es fácil de obtener: es un producto de factores \((n-1)(n-2)\cdots\) que
se anula en todos los índices anteriores. Lo puedes hacer siempre.

## Cierre (07:42–07:56)

**[07:42]** Bueno, pues enhorabuena: ya tienes un truco para resolver cualquier problema
de sucesiones. Ponme vuestras sucesiones favoritas en los comentarios, que las estoy
esperando. Hasta el próximo vídeo.

**[07:56]** [Música]
