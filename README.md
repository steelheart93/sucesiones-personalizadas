# Sucesiones personalizadas

> **El siguiente número lo eliges tú.** La fórmula verifica el polinomio que hace
> verdadera esa elección.

Este proyecto nace de una fórmula manuscrita de 2018, inspirada en el video
[«¿Cuál es el siguiente número de esta sucesión?»](https://www.youtube.com/watch?v=YghBJcxkhPY)
del canal **Derivando**. La fórmula no es la del video: es una forma personal de la
**interpolación de Newton**, y ahora es un laboratorio interactivo para entenderla y
comprobarla.

## Qué es (y qué no es)

- **Es** un laboratorio para elegir una sucesión, elegir un siguiente término y ver cómo
  la fórmula construye y verifica el polinomio que pasa por todos los puntos.
- **Es** una forma explícita de la interpolación de Newton/Gregory–Newton, un resultado
  clásico del siglo XVII.
- **No es** un teorema nuevo ni un método de predicción. La fórmula no adivina la regla
  de una sucesión: construye una fórmula consistente con tus datos y tu elección.

La investigación de fuentes está en
[`docs/matematica/04-fuentes.md`](docs/matematica/04-fuentes.md).

## Estado

**Fase 1 — Laboratorio de comprobación (MVP).** La app funciona localmente:

- elige la sucesión y el siguiente término;
- muestra la fórmula del papel, los coeficientes de Newton y la construcción del video;
- verifica con aritmética exacta que todas las vistas coinciden;
- incluye gráfica, tabla de diferencias y presets.

El libro queda en pausa. El foco actual es definir bien la fórmula y comprobarla.

## Quickstart

Requiere Node.js 22.23 o superior (Astro 7).

```bash
npm install
npm run dev        # http://localhost:4321
npm test           # tests del núcleo matemático
npm run check      # chequeo de tipos de Astro/Svelte
npm run build      # build estático
npm run math       # cuaderno matemático en Node (sin dependencias)
```

## Qué muestra el laboratorio

### Modo C — verificar una elección

Eliges \(L=a_m\) y la fórmula devuelve exactamente \(L\):

\[
S_m=\sum_{n=1}^{m}\beta_n\prod_{i=1}^{n-1}(i-m)=L.
\]

### Modo P — continuación natural

Con solo los términos conocidos, la fórmula devuelve la continuación del polinomio
interpolador. No es «la regla» de la sucesión: es una continuación posible.

### Tres vistas que deben coincidir

1. **Fórmula del papel:** \(\beta_n\), productos y suma.
2. **Polinomio de Newton:** \(c_n\), \(P(i)=a_i\) y \(P(m)=L\).
3. **Construcción del video:** \(P_1,P_2,\dots,P_m\), paso a paso.

Si las tres coinciden, la comprobación está completa.

## Estructura

```text
src/
  lib/core/              motor exacto: fracciones, β, Newton, LaTeX
  components/            laboratorio, KaTeX y gráfica
  layouts/               layout base
  pages/                 portada del laboratorio
  styles/                estilos
public/                  favicon
experiments/             cuaderno matemático en Node
transcripcion/           ficha del video, ASR y transcripción revisada
docs/matematica/         intención, experimentos, demostraciones, notación, fuentes
specs/                   especificaciones por incremento
legacy/2018/             fórmula manuscrita y prototipo original
```

## Stack

- **Astro 7** para el sitio estático.
- **Svelte 5** para el laboratorio interactivo.
- **TypeScript** para el núcleo matemático.
- **KaTeX** para las fórmulas.
- **Vitest** para los tests.
- **Starlight** se incorporará cuando se retome el libro, no antes.

Sin backend, sin base de datos, sin autenticación.

## Comandos verificados

| Acción | Comando |
|---|---|
| Desarrollo | `npm run dev` |
| Tests | `npm test` |
| Chequeo de tipos | `npm run check` |
| Build | `npm run build` |
| Cuaderno matemático | `npm run math` |

## Documentación matemática

| Documento | Contenido |
|---|---|
| [`00-intencion.md`](docs/matematica/00-intencion.md) | qué quería hacer la fórmula y las lecturas C/P |
| [`01-experimentos.md`](docs/matematica/01-experimentos.md) | resultados y comparación |
| [`02-demostraciones.md`](docs/matematica/02-demostraciones.md) | teoremas, relación con Newton y límites |
| [`03-notacion.md`](docs/matematica/03-notacion.md) | notación propuesta y equivalencias |
| [`04-fuentes.md`](docs/matematica/04-fuentes.md) | investigación: la fórmula es conocida; fuentes y encuadre |

## Créditos

- Video: [Derivando — «¿Cuál es el siguiente número de esta sucesión?»](https://www.youtube.com/watch?v=YghBJcxkhPY)
  (2018).
- Fórmula manuscrita: `legacy/2018/original.jpeg`.
- Interpolación de Newton: teoría clásica, siglo XVII.

## Licencia

Pendiente de decisión. El código y el libro podrán tener licencias distintas; se definirá
antes de publicar.
