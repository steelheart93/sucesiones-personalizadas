# Ficha del video — «¿Cuál es el siguiente número de esta sucesión?»

> **Uso:** fuente de inspiración del proyecto. No es la fórmula del proyecto ni se
> reproduce literalmente en el libro.

| Dato | Valor |
|---|---|
| Título | ¿Cuál es el siguiente número de esta sucesión? |
| Canal | Derivando |
| Autor | Eduardo Sáenz de Cabezón |
| URL | https://www.youtube.com/watch?v=YghBJcxkhPY |
| Publicación | 3 de octubre de 2018 |
| Duración | 8:02 (482 s) |
| Vistas | ~1.171.834 (consultado el 2026-12-02) |
| Idioma | Español (España) |
| Subtítulos | Automáticos (ASR), español |

## Descripción original

> Te voy a enseñar un truco matemático para resolver cualquier problema de sucesiones.
> ¡Vamos a verlo paso a paso!
>
> ¡Suscríbete al canal!
>
> Sigue a Eduardo Sáenz de Cabezón:
> http://twitter.com/edusadeci
> Síguenos en Facebook:
> www.facebook.com/DerivandoYouTube

## De qué trata

El video presenta un truco de interpolación polinómica: dada una lista finita de
números, se puede elegir **cualquier** número como siguiente término y construir una
fórmula (un polinomio) que tenga a los números dados como primeros términos y al número
elegido como siguiente. El ejemplo del video es:

\[
1,\ 7,\ 11 \quad\longrightarrow\quad \text{elegimos } \pi.
\]

La construcción es recursiva: en cada paso se añade un término que se anula en todos los
índices anteriores y se ajusta para que la fórmula valga lo deseado en el índice nuevo.
Es la forma constructiva de la interpolación de Newton.

## Archivos relacionados

- `transcripcion/01-asr.md` — transcripción automática literal, con timestamps.
- `transcripcion/02-revisada.md` — transcripción revisada y guion matemático.
- `legacy/2018/original.jpeg` — la fórmula manuscrita de 2018.
- `legacy/2018/index.html` — prototipo de 2018.
- `docs/matematica/` — reconstrucción matemática del proyecto.

## Método de transcripción

1. Se descargaron los subtítulos automáticos con `scripts/fetch-transcripcion.mjs`
   (YouTube Innertube, cliente IOS, formato `json3`).
2. Se guardó el texto literal en `01-asr.md`, sin editar.
3. Se corrigió la notación matemática a mano en `02-revisada.md`, contrastando con el
   contexto y con las fórmulas que se ven en el video.

El ASR confunde con frecuencia números, nombres y símbolos. Por ejemplo:

| ASR | Lectura correcta |
|---|---|
| «17 11» | «1, 7, 11» |
| «pig» | «π» |
| «suben» / «de sub n» | «a_n» |
| «a 13» | «13» |
| «menos n 1 por n menos dos» | «−(n−1)(n−2)» |
| «dos ponentes» | «2n» (números pares) |

## Derechos y atribución

El video pertenece a su autor y canal. La transcripción se conserva como material de
estudio y reconstrucción. El libro del proyecto no reproduce la transcripción completa:
explica el método con palabras propias, cita el video y enlaza a la fuente original.
