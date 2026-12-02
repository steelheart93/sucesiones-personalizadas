# AGENTS.md — Sucesiones personalizadas

## Contrato

- Al inicio lee `PROJECT.md` y `AGENTS_MEMORY.md`. Si no cuadran con el disco, manda el disco.
- Precedencia: instrucción en vivo > este archivo > `docs/matematica/` y `libro/canon/` > `PROJECT.md` > `AGENTS_MEMORY.md`.
- Responde en español. Contenido, UI y prosa en español; código con nombres claros y comentarios en español.
- Cambio mínimo; estilo del archivo vecino. Lo desconocido se marca `?`; no inventes matemática, fuentes ni resultados.

## Fuentes de verdad

| Qué | Dónde |
|---|---|
| Intención, reconstrucción y notación | `docs/matematica/` |
| Verificación matemática | `experiments/reconstruccion.mjs` |
| App y laboratorio | `src/` |
| Fuente original (video, ASR) | `transcripcion/` |
| Canon del libro (fase 3) | `libro/canon/` |
| Capítulos (fase 3) | `src/content/docs/libro/` + `libro/registros/` |
| Estado global | `PROJECT.md` |
| Decisiones durables y trampas | `AGENTS_MEMORY.md` |
| Prototipo de 2018 | `legacy/2018/` |

- La fórmula del papel se conserva como artefacto; la interpretación vigente es `docs/matematica/03-notacion.md` y se valida con el script.
- El video es inspiración, no la fórmula del proyecto. El libro no reproduce la transcripción completa: la cita y reformula.

## Flujo

- Incremento = unidad pequeña, completa y verificable; spec en `specs/NNN-slug.md`.
- **T0:** typo/docs sin lógica. **T1:** feature acotada, doc o experimento; spec ≤1 página. **T2:** modelo matemático/notación, stack, tesis/outline, mover/borrar, publicar; aprobación previa.
- Antes de la app, la matemática debe estar en `docs/matematica/` y validada por el script.
- Cambio de fórmula: actualizar notación, demostración, tests y docs; no solo código.
- Cierre: resumen, evidencia, archivos, comandos y commit sugerido.

## Comandos

| Acción | Comando |
|---|---|
| Verificar matemática | `node experiments/reconstruccion.mjs` |
| Regenerar ASR | `node scripts/fetch-transcripcion.mjs` |
| Desarrollo | `npm run dev` |
| Tests | `npm test` |
| Chequeo de tipos | `npm run check` |
| Build | `npm run build` |

## Validación

- Matemática: ejecutar el script y revisar demostraciones; no declarar verificado sin evidencia.
- Libro: afirmaciones vs fuentes, notación vs canon, ejemplos vs núcleo.
- App: tests del núcleo + revisión manual de accesibilidad.
- El pase de validación es distinto del que escribió.

## Git

- El humano hace add/commit/push. El agente solo lee `git status/diff/log` y propone mensaje.
- No sobrescribas cambios del usuario sin confirmación.

## Siempre / Pedir antes / Nunca

**Siempre:** leer contexto; verificar con evidencia; documentar; marcar `?`.
**Pedir antes:** T2; dependencias; borrar/mover; publicar; commit.
**Nunca:** inventar matemática o fuentes; declarar terminado sin evidencia; git de escritura; publicar sin aprobación.

## Reglas del proyecto

- La fórmula no predice: construye o verifica. Mostrar C y P.
- Encuadre: original en su forma + conexión con Newton; sin reclamar novedad matemática.
- Stack: Astro + Svelte + TypeScript + KaTeX; Starlight cuando se retome el libro. No agregar nada sin justificar.
- Legacy en `legacy/2018/`; no borrar sin confirmación.
- Libro: voz cercana + rigor; canon antes de prosa; cada capítulo con registro.

## Referencias

- `PROJECT.md` — estado, comandos y mapa.
- `AGENTS_MEMORY.md` — decisiones durables y trampas.
- `docs/contexto/` — bootstraps originales, guía histórica.
