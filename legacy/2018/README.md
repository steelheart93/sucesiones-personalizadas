# Legacy 2018 — prototipo original

> **Estado:** archivo histórico. No se usa en la app nueva ni se corrige aquí.
> **Motivo:** conservar la fórmula manuscrita, el primer prototipo y las notas que
> originaron el proyecto.

## Contenido

| Archivo | Qué es |
|---|---|
| `original.jpeg` | la fórmula manuscrita de 2018, con la nota y el ejemplo del video |
| `index.html` | primer prototipo en HTML + MathJax 2.7.7 |
| `apuntes.txt` | borrador de código generado con ChatGPT a partir del LaTeX |
| `public/fonts/` | Font Awesome que usaba el prototipo (no se usa en la app nueva) |

## Qué se conserva y qué no

- La imagen es la fuente histórica de la fórmula. Se cita en el libro.
- El `index.html` y `apuntes.txt` se conservan como evidencia del primer intento, pero
  **no** son la base de la implementación nueva.
- Las fuentes de Font Awesome no se usan en la app nueva (KaTeX reemplaza la tipografía
  matemática; los iconos, si hacen falta, serán SVG propios).

## Problemas conocidos del prototipo

- `productTerm(m, n)` ignora `n` y devuelve siempre \((m-1)!\).
- `calculate_sm` llama a `calculate_bn` con un solo valor de `alpha`, no con la lista.
- `calcularProductoria` multiplica \(m\) factores en lugar de \(m-1\).
- `combinatoria` usa factoriales con números flotantes; pierde precisión.
- `escribir` acumula texto con `innerText` y no renderiza bien los saltos de línea.
- MathJax 2.7.7 está obsoleto y se carga desde un CDN.

Estos problemas se documentan en el libro como parte del recorrido: del primer prototipo
a una implementación con tests.

## Cómo se relaciona con la versión nueva

- La fórmula se reconstruye en `docs/matematica/`.
- El cuaderno reproducible está en `experiments/reconstruccion.mjs`.
- La app nueva vivirá en la raíz del repo (Astro + Svelte), no en este directorio.
