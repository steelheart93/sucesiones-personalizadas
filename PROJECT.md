# PROJECT.md — estado actual

> Describe el proyecto HOY; no es normativo. Las reglas están en `AGENTS.md`.
> Si una ruta o un comando deja de ser cierto, corrígelo antes de seguir.
> **Última actualización:** 2026-12-02 (incremento 002 — laboratorio MVP).

## Stack

- **App:** Astro 7 + Svelte 5 + TypeScript + KaTeX.
- **Tests:** Vitest.
- **Formato:** Prettier.
- **Estado:** sitio estático; sin backend, base de datos ni autenticación.
- **Libro:** Starlight se incorporará cuando se retome; ahora está en pausa.
- **Node:** 26 local; el proyecto requiere Node 18 o superior.

## Comandos verificados

| Acción | Comando | Verificado |
|---|---|---|
| Instalar dependencias | `npm install` | 2026-12-02 |
| Desarrollo | `npm run dev` | 2026-12-02 |
| Tests del núcleo | `npm test` | 2026-12-02 |
| Chequeo de tipos | `npm run check` | 2026-12-02 |
| Build estático | `npm run build` | 2026-12-02 |
| Cuaderno matemático | `npm run math` | 2026-12-02 |
| Regenerar ASR | `node scripts/fetch-transcripcion.mjs` | 2026-12-02 |

## Estado

- **Fase 0 — Reconstrucción:** cerrada. La fórmula se documentó, se demostró y se
  verificó con el script C/P.
- **Fase 1 — Laboratorio MVP:** implementado y funcionando en local.
  - Modos C (verificar elección) y P (continuación natural).
  - Tres vistas: fórmula del papel, polinomio de Newton y construcción del video.
  - Aritmética exacta con fracciones y π simbólico.
  - Gráfica SVG, tabla de diferencias y presets.
  - Tests del núcleo y build de Astro pasan.
- **Libro:** en pausa. No se escribe prosa hasta retomarlo.
- **Investigación:** la fórmula es equivalente a la interpolación de
  Newton/Gregory–Newton; no se presenta como hallazgo nuevo.

## Mapa

| Ruta | Qué contiene |
|---|---|
| `AGENTS.md` | reglas del proyecto |
| `PROJECT.md` | este archivo |
| `AGENTS_MEMORY.md` | decisiones durables y trampas |
| `README.md` | presentación y quickstart |
| `src/lib/core/` | motor exacto: fracciones, valores, β, Newton, LaTeX |
| `src/lib/core/newton.test.ts` | tests del núcleo |
| `src/components/` | `Lab.svelte`, `Katex.svelte`, `PolynomialPlot.svelte` |
| `src/layouts/` | layout base |
| `src/pages/index.astro` | portada del laboratorio |
| `src/styles/global.css` | estilos del laboratorio |
| `public/favicon.svg` | icono |
| `experiments/reconstruccion.mjs` | cuaderno reproducible C/P |
| `transcripcion/` | ficha, ASR literal y transcripción revisada |
| `docs/matematica/` | intención, experimentos, demostraciones, notación, fuentes |
| `specs/` | especificaciones por incremento |
| `legacy/2018/` | fórmula manuscrita y prototipo original |
| `docs/contexto/` | bootstraps originales (guía histórica) |

## Entornos

- **Local:** Windows 11, PowerShell, Node 26. `npm run dev` en
  `http://localhost:4321`.
- **Staging:** no existe.
- **Producción:** no existe. El deploy se decidirá en una fase posterior
  (GitHub Pages es la opción natural).

## Riesgos

- **Novedad matemática:** la fórmula no es nueva; se conecta con Newton. El encuadre del
  proyecto es «redescubrimiento personal + laboratorio interactivo». No reclamar novedad.
- **Alcance:** app + libro es grande. El libro está en pausa; el foco es la app y la
  comprobación.
- **Transcripción:** el ASR confunde fórmulas; la versión revisada se contrasta con el
  contexto.
- **Derechos del video:** la transcripción es material de estudio; el libro, si se
  retoma, parafrasea y cita.
- **Exactitud:** el núcleo usa BigInt; la gráfica usa números para dibujar, pero las
  tablas y comprobaciones son exactas.

## Supuestos abiertos

- Deploy: `?` (GitHub Pages, Netlify o Vercel).
- Licencia del código y del libro: `?`.
- Título definitivo del libro: `?` (en pausa).
- ¿Se agrega URL compartible al laboratorio? `?` (buena siguiente mejora).
- ¿Se agrega un modo «reto» o comparación con OEIS? `?` (no prioritario).

## Próximo paso

Revisar el laboratorio en local y decidir:
1. si el modo C/P y las tres vistas son suficientes para la comprobación;
2. si se agrega URL compartible y un enlace a la demostración;
3. si se prepara el deploy estático.
