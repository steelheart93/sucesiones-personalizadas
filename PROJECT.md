# PROJECT.md — estado actual

> Describe el proyecto HOY; no es normativo. Las reglas están en `AGENTS.md`.
> Si una ruta o un comando deja de ser cierto, corrígelo antes de seguir.
> **Última actualización:** 2026-12-02 (incremento 001 — reconstrucción).

## Stack

- **Actual:** Node.js 26 para los experimentos y la transcripción; Markdown + LaTeX para
  la documentación.
- **Planificado:** Astro + Starlight + Svelte + TypeScript + KaTeX para la app y el libro.
- **Sin backend, sin base de datos, sin autenticación.** La app será estática.
- **Test runner previsto:** Vitest (aún no instalado).
- **Control de versiones:** git; los commits los hace el humano.

## Comandos verificados

| Acción | Comando | Verificado |
|---|---|---|
| Verificar la matemática | `node experiments/reconstruccion.mjs` | 2026-12-02 |
| Regenerar la transcripción ASR | `node scripts/fetch-transcripcion.mjs` | 2026-12-02 |
| Tests de la app | `?` | pendiente del stack |
| Build de la app | `?` | pendiente del stack |

Solo se registran comandos que existan de verdad. `?` = pendiente de confirmar.

## Estado

- **Fase 0 — Reconstrucción:** entregada, pendiente de revisión del usuario.
- Legacy movido a `legacy/2018/`; el prototipo original se conserva.
- Bootstraps movidos a `docs/contexto/`; el nuevo `AGENTS.md` es la regla vigente.
- Transcripción del video: ficha + ASR literal + versión revisada.
- Cuaderno reproducible C/P: `experiments/reconstruccion.mjs` pasa todas las pruebas.
- Documentación matemática: intención, experimentos, demostraciones y notación.
- App y libro: no iniciados; el stack está decidido, pero no instalado.

## Mapa

| Ruta | Qué contiene |
|---|---|
| `AGENTS.md` | reglas del proyecto |
| `PROJECT.md` | este archivo: estado, comandos, mapa |
| `AGENTS_MEMORY.md` | decisiones durables y trampas |
| `README.md` | presentación y quickstart |
| `legacy/2018/` | fórmula manuscrita, prototipo y notas originales |
| `transcripcion/` | ficha del video, ASR literal y transcripción revisada |
| `docs/matematica/` | intención, experimentos, demostraciones, notación |
| `experiments/` | cuaderno reproducible de la fórmula |
| `scripts/` | utilidades de transcripción y, más adelante, build |
| `specs/` | especificaciones por incremento |
| `docs/contexto/` | bootstraps originales (guía histórica) |
| `libro/` | canon y registros del libro (se creará en la fase 3) |
| `src/` | app Astro/Svelte (se creará en la fase 2) |

## Entornos

- **Local:** Windows 11, PowerShell, Node 26, Python 3.15, ffmpeg disponible.
- **Staging:** no existe.
- **Producción:** no existe. El deploy se decidirá en la fase 5 (GitHub Pages es la opción
  natural).

## Riesgos

- **Ambigüedad matemática:** la fórmula del papel tiene índices y signos ambiguos. Se
  documentan C y P, y se valida con el script. No se elige una lectura por intuición.
- **Alcance:** app + libro es grande. Se trabaja por incrementos; el libro se escribe al
  final, con canon previo.
- **Transcripción:** el ASR confunde fórmulas. La versión revisada se contrasta con el
  contexto; los pasajes dudosos se marcan `[?]`.
- **Derechos del video:** la transcripción es material de estudio; el libro parafrasea y
  cita.
- **Honestidad matemática:** la fórmula es original en su forma, pero se conecta con
  Newton. El libro lo dice explícitamente.

## Supuestos abiertos

- Lectura principal C, P o ambas: el usuario eligió mostrar ambas y decidir después.
- Título definitivo del libro: `?`.
- Host de deploy: `?`.
- Licencia del código y del libro: `?`.
- Nivel exacto del libro: cercano + rigor; el alcance por capítulos se define en el canon.

## Próximo paso

Revisar el incremento 001 con el usuario. Si la reconstrucción y la notación se aprueban,
pasar a la fase 1: crear el proyecto Astro + Starlight + Svelte, portar el núcleo a
TypeScript y escribir los tests con Vitest.
