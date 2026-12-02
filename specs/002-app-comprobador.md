# 002 — Laboratorio de comprobación (MVP)

> **Tier:** T1 (feature acotada) + T2 por instalación de stack, ya aprobado.
> **Estado:** implementado, pendiente de revisión del usuario.
> **Fecha:** 2026-12-02.
> **Gate:** el usuario revisa la app y decide si el modo C/P y las tres vistas son
> suficientes para la comprobación.

## Objetivo

Construir un laboratorio web que permita elegir una sucesión y un siguiente término, y
comprobar visualmente que la fórmula del papel, el polinomio de Newton y la construcción
del video producen el mismo resultado.

## Contexto

- La fórmula es equivalente a la interpolación de Newton/Gregory–Newton.
- El foco del proyecto pasó a la app; el libro queda en pausa.
- La lectura C verifica el término elegido; la lectura P da la continuación polinómica.
- El usuario quiere una app sencilla, con código legible y sin dependencias innecesarias.

## Alcance

**Incluye:**

- Proyecto Astro + Svelte + TypeScript + KaTeX.
- Núcleo exacto: fracciones, valores con π, β, coeficientes de Newton, diferencias,
  construcción recursiva.
- Laboratorio con:
  - entrada de sucesión y término elegido;
  - modos C y P;
  - presets (video, natural, Fibonacci, cuadrados, primos, geométrica, constante);
  - fórmula del papel con tabla de β y productos;
  - polinomio de Newton con tabla de coeficientes y valores;
  - construcción del video paso a paso;
  - tabla de diferencias;
  - gráfica SVG;
  - comprobaciones automáticas.
- Tests del núcleo con Vitest.
- README, PROJECT, AGENTS y documentación de fuentes actualizados.

**No incluye:**

- Libro o capítulos.
- Starlight (se difiere).
- Deploy.
- URL compartible (queda como mejora).
- Comparación con OEIS.

## Criterios de aceptación

- [x] `npm test` pasa (18 tests).
- [x] `npm run check` pasa sin errores.
- [x] `npm run build` genera el sitio estático.
- [x] El modo C verifica el ejemplo `1,7,11 → π`.
- [x] El modo P devuelve `13` para `1,7,11`.
- [x] Fibonacci + 8 verifica 8 y muestra la alternativa natural 11.
- [x] La fórmula del papel, el polinomio y la construcción del video coinciden.
- [x] La aritmética es exacta; π se trata como símbolo.
- [x] La app es responsive y accesible en lo básico.
- [ ] El usuario revisa la app y confirma el alcance.

## Verificación

```bash
npm test
npm run check
npm run build
```

Resultado esperado:

- 18 tests pasan.
- 0 errores de tipos.
- Build estático correcto.

## Archivos principales

| Archivo | Propósito |
|---|---|
| `src/lib/core/fraction.ts` | fracciones exactas con BigInt |
| `src/lib/core/value.ts` | valores `a + bπ` y parseo |
| `src/lib/core/newton.ts` | β, Newton, diferencias, trazas |
| `src/lib/core/newton.test.ts` | tests del núcleo |
| `src/components/Lab.svelte` | laboratorio interactivo |
| `src/components/PolynomialPlot.svelte` | gráfica SVG |
| `src/components/Katex.svelte` | render de fórmulas |
| `src/pages/index.astro` | portada |
| `src/layouts/BaseLayout.astro` | layout base |
| `src/styles/global.css` | estilos |

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Presentar la fórmula como nueva | Documentación y copy explican la conexión con Newton |
| Confundir C con predicción | El modo P y el texto aclaran que es una continuación posible |
| Crecimiento de coeficientes | La app usa exactitud; la gráfica se limita a una ventana visible |
| Complejidad innecesaria | Stack mínimo, sin backend ni librería de UI |

## Preguntas abiertas

- ¿Agregar URL compartible con la sucesión y el término elegido?
- ¿Agregar un enlace visible a la demostración?
- ¿Preparar GitHub Pages para publicar el MVP?
- ¿Reanudar el libro más adelante o cerrarlo como ensayo corto?

## Commit sugerido

```text
feat: laboratorio interactivo de comprobación

- agrega el núcleo exacto y los tests de la fórmula
- implementa Astro + Svelte + KaTeX con modos C/P
- muestra fórmula, polinomio, construcción y diferencias
- actualiza contexto y documentación de fuentes
```
