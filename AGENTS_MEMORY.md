# AGENTS_MEMORY.md — conocimiento durable

> Solo lo que seguirá siendo cierto en tres meses y no está en `PROJECT.md`.
> Formato: `AAAA-MM-DD — hecho (motivo). Verificación.`
> Si contradice `AGENTS.md`, gana `AGENTS.md`. Poda lo obsoleto.

## Decisiones

- 2026-12-02 — La fórmula del papel **no es la del video**; se conserva como artefacto
  histórico. Se estudian dos lecturas: C (verifica el término elegido) y P (continuación
  polinómica). Verificación: `experiments/reconstruccion.mjs`.
- 2026-12-02 — La lectura fiel del papel usa suma \(n=1..m\) y producto
  \(\prod_{i=1}^{n-1}(i-m)\), con \(\beta_n\) tal como está. Con eso \(S_m=a_m\).
  Verificación: Teorema 2 de `docs/matematica/02-demostraciones.md`.
- 2026-12-02 — Encuadre del libro: **original en su forma + conexión con Newton**. No se
  reclama novedad matemática. Aprobado por el usuario.
- 2026-12-02 — Stack elegido: **Astro + Starlight + Svelte + TypeScript + KaTeX**. La app
  no se implementa hasta validar la matemática.
- 2026-12-02 — El libro será web + PDF; voz cercana con rigor. Aprobado por el usuario.
- 2026-12-02 — El prototipo de 2018 se mueve a `legacy/2018/`; no se borra. Aprobado por
  el usuario.
- 2026-12-02 — La transcripción se obtiene de los subtítulos automáticos de YouTube y se
  corrige a mano. El ASR literal se conserva; la versión revisada es la de lectura.
- 2026-12-02 — Investigación: la fórmula es equivalente a la interpolación de
  Newton/Gregory–Newton (1687). No se presentará como hallazgo nuevo. Foco en el
  laboratorio; libro en pausa. Ver `docs/matematica/04-fuentes.md`.
- 2026-12-02 — Laboratorio MVP implementado con Astro 7 + Svelte 5 + TypeScript + KaTeX.
  Tres vistas: fórmula del papel, polinomio de Newton y construcción del video. Tests,
  `npm run check` y `npm run build` pasan. Starlight se difiere hasta retomar el libro.

## Trampas y fallos conocidos

- La notación del papel tiene \(\beta_0\) indefinido, un producto que parece constante y
  un signo que no coincide con la diferencia estándar. No «corregir» sin documentar la
  lectura y sin actualizar la demostración.
- El ASR confunde «1, 7, 11» con «17 11», «π» con «pig» y «a_n» con «suben». No usar el
  ASR como fuente matemática directa.
- La lectura P no adivina la regla de Fibonacci, primos o geométricas; da la continuación
  polinómica. No presentarla como predictor universal.
- El prototipo de 2018 tiene errores de índice y de productoria; no usarlo como base de
  código.
- En Svelte, las llaves de LaTeX dentro de un atributo estático (`tex="..._{i=1}..."`)
  se interpretan como expresiones JS. Usar `tex={'...'}` para los literales con llaves.
  Síntoma: error de build `i is not defined`.

## Entorno y herramientas

- Windows 11, PowerShell. Node 26, Python 3.15, ffmpeg disponible.
- No hay `pnpm` ni `yarn` verificados; usar `npm` cuando se instale el stack.
- El README original estaba en UTF-16; el nuevo se escribe en UTF-8.
- 2026-12-02 — La configuración de VS Code (`.vscode/`) es local y está ignorada;
  no se versiona. Se eliminó la carpeta heredada de otro proyecto.

## Preferencias del autor

- Idioma del contenido y la UI: español.
- Código fácil de leer, sin dependencias innecesarias.
- Trabajo por incrementos, con explicación y revisión antes de seguir.
- Honestidad sobre lo que la fórmula hace y lo que no.
