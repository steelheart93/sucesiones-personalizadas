# 001 — Reconstrucción matemática y fuentes

> **Tier:** T2 (define el modelo matemático y la notación del proyecto).
> **Estado:** entregado, pendiente de revisión del usuario.
> **Fecha:** 2026-12-02.
> **Gate:** el usuario revisa la reconstrucción y confirma la notación; la lectura
> principal (C/P) puede quedar abierta hasta después de la app.

## Objetivo

Entender qué hace la fórmula manuscrita de 2018, separar la intención de la notación,
documentar las lecturas coherentes (C y P) y dejar una base reproducible para la app y el
libro.

## Contexto

- La fórmula de 2018 se inspiró en el video de Derivando, pero no es la misma.
- La nota del papel dice que permite «postular un número cualquiera como el siguiente» y
  «demostrarlo».
- La notación del papel tiene índices ambiguos: \(\beta_0\), producto constante, signo y
  alcance de \(m\).
- El repo era un prototipo de 2018 sin tests; el legacy se conserva en `legacy/2018/`.

## Alcance

**Incluye:**

- Mover el prototipo a `legacy/2018/`.
- Crear los archivos de contexto (`AGENTS.md`, `PROJECT.md`, `AGENTS_MEMORY.md`).
- Transcribir el video (ASR literal + revisada).
- Implementar el cuaderno reproducible `experiments/reconstruccion.mjs`.
- Documentar la intención, los experimentos, las demostraciones y la notación.
- Verificar C, P y la relación con la construcción del video.

**No incluye:**

- Código de la app (Astro/Svelte).
- Capítulos del libro.
- Deploy.
- Decisiones definitivas de título, portada o licencia.

## Entregables

| Archivo | Propósito |
|---|---|
| `legacy/2018/` | prototipo, imagen y fuentes originales |
| `transcripcion/00-ficha.md` | metadatos y atribución del video |
| `transcripcion/01-asr.md` | transcripción automática literal |
| `transcripcion/02-revisada.md` | transcripción limpia y guion matemático |
| `experiments/reconstruccion.mjs` | cuaderno reproducible C/P |
| `docs/matematica/00-intencion.md` | qué quería hacer la fórmula |
| `docs/matematica/01-experimentos.md` | resultados y observaciones |
| `docs/matematica/02-demostraciones.md` | teoremas y límites |
| `docs/matematica/03-notacion.md` | notación propuesta |
| `AGENTS.md`, `PROJECT.md`, `AGENTS_MEMORY.md` | contexto del proyecto |

## Criterios de aceptación

- [x] `node experiments/reconstruccion.mjs` termina con código 0 y todas las
      comprobaciones pasan.
- [x] La lectura C devuelve el término elegido para el ejemplo del video y para al menos
      10 sucesiones.
- [x] La lectura P coincide con la evaluación del polinomio de Newton en \(k+1\).
- [x] Se verifica \(c_n=(-1)^{n-1}\beta_n\) para todos los casos.
- [x] Las 40 pruebas aleatorias pasan.
- [x] La transcripción revisada cubre todo el contenido hablado; los pasajes dudosos están
      marcados.
- [x] La notación propuesta define todos los símbolos y mapea la del papel.
- [x] La demostración explica por qué C y P funcionan, no solo que funcionan.
- [x] No se escribió código de la app.
- [x] No hay secretos ni datos personales.
- [ ] El usuario revisó y confirmó la reconstrucción.

## Resultado (2026-12-02)

```bash
node experiments/reconstruccion.mjs
# OK: todas las comprobaciones pasaron.
```

- 10 sucesiones de ejemplo + 40 aleatorias.
- C: \(S_m=L\) en todos los casos.
- P: coincide con Newton en \(k+1\) en todos los casos.
- Relación \(c_n=(-1)^{n-1}\beta_n\) verificada.
- Lecturas literales documentadas y descartadas: producto constante \(-30\), producto
  positivo \(-10-\pi\), \(\beta_0\) indefinido.

Pendiente: revisión del usuario y decisión sobre la lectura principal (C/P).

## Tareas

1. Mover `index.html`, `apuntes.txt`, `original.jpeg` y `public/` a `legacy/2018/`.
2. Mover los bootstraps a `docs/contexto/`.
3. Escribir `scripts/fetch-transcripcion.mjs` y generar `01-asr.md`.
4. Escribir `02-revisada.md` corrigiendo la notación.
5. Implementar `experiments/reconstruccion.mjs`.
6. Escribir los cuatro documentos de `docs/matematica/`.
7. Crear `AGENTS.md`, `PROJECT.md`, `AGENTS_MEMORY.md` y el nuevo `README.md`.
8. Ejecutar el script y revisar los resultados.
9. Pedir revisión del usuario.

## Verificación

```bash
node experiments/reconstruccion.mjs
```

Criterio: salida con «OK: todas las comprobaciones pasaron» y código de salida 0.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Forzar la fórmula a ser la del video | Se documentan C y P; no se asume una equivalencia literal |
| Notación ambigua | Tabla de equivalencias y convenios explícitos |
| ASR con errores | Transcripción literal + revisada + marcas `[?]` |
| Derechos del video | Transcripción para estudio; el libro parafrasea y cita |
| Alcance excesivo | Este incremento no toca la app ni el libro |

## Preguntas abiertas

- ¿La lectura principal es C, P o ambas? (El usuario eligió mostrar ambas y decidir
  después.)
- ¿Qué título tendrá el libro?
- ¿Dónde se publicará la app? (GitHub Pages es la opción natural; se decide en la fase de
  deploy.)
- ¿Qué licencia tendrá el código y el libro?

## Commit sugerido

```text
meta: reconstrucción matemática y fuentes del proyecto

- mueve el prototipo de 2018 a legacy/2018/
- transcribe el video (ASR literal y revisada)
- agrega el cuaderno C/P y las demostraciones
- define la notación provisional y el contexto del proyecto
```
