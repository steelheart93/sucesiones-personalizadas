<script lang="ts">
  import type { GraphData, Mode } from '../lib/core';

  interface Props {
    graph: GraphData;
    mode: Mode;
  }

  let { graph, mode }: Props = $props();

  const width = 760;
  const height = 380;
  const margin = { top: 24, right: 28, bottom: 48, left: 64 };

  function sx(x: number): number {
    return (
      margin.left +
      ((x - graph.xMin) / (graph.xMax - graph.xMin)) * (width - margin.left - margin.right)
    );
  }

  function sy(y: number): number {
    return (
      margin.top +
      (1 - (y - graph.yMin) / (graph.yMax - graph.yMin)) * (height - margin.top - margin.bottom)
    );
  }

  function formatTick(value: number): string {
    if (!Number.isFinite(value)) return '';
    if (Math.abs(value) >= 1000) return value.toExponential(1);
    return value.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  }

  let curvePath = $derived.by(() => {
    let path = '';
    let started = false;
    for (const sample of graph.samples) {
      if (!Number.isFinite(sample.y)) {
        started = false;
        continue;
      }
      const x = sx(sample.x).toFixed(2);
      const y = sy(sample.y).toFixed(2);
      path += started ? ` L ${x} ${y}` : `M ${x} ${y}`;
      started = true;
    }
    return path;
  });

  let maxNode = $derived(Math.max(...graph.points.map((point) => point.x)));
  let xTicks = $derived(Array.from({ length: maxNode }, (_, index) => index + 1));
  let yTicks = $derived(
    Array.from({ length: 5 }, (_, index) => {
      const ratio = index / 4;
      return graph.yMax - (graph.yMax - graph.yMin) * ratio;
    }),
  );
</script>

<figure class="plot-panel panel">
  <figcaption class="plot-caption">
    <span class="eyebrow">La curva</span>
    <span>
      {mode === 'C'
        ? 'El polinomio pasa por los términos conocidos y por el que elegiste.'
        : 'El polinomio pasa por los términos conocidos; el punto hueco es la continuación natural.'}
    </span>
  </figcaption>

  <div class="plot-wrap">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="plot-title plot-desc">
      <title id="plot-title">Gráfica del polinomio interpolador</title>
      <desc id="plot-desc"> Puntos de la sucesión y curva del polinomio que pasa por ellos. </desc>

      <defs>
        <clipPath id="plot-clip">
          <rect
            x={margin.left}
            y={margin.top}
            width={width - margin.left - margin.right}
            height={height - margin.top - margin.bottom}
          />
        </clipPath>
      </defs>

      <g class="plot-grid">
        {#each yTicks as tick}
          <line x1={margin.left} x2={width - margin.right} y1={sy(tick)} y2={sy(tick)} />
          <text x={margin.left - 10} y={sy(tick) + 4} text-anchor="end">
            {formatTick(tick)}
          </text>
        {/each}
        {#each xTicks as tick}
          <line x1={sx(tick)} x2={sx(tick)} y1={margin.top} y2={height - margin.bottom} />
          <text x={sx(tick)} y={height - margin.bottom + 22} text-anchor="middle">
            {tick}
          </text>
        {/each}
      </g>

      <line
        class="plot-axis"
        x1={margin.left}
        x2={width - margin.right}
        y1={height - margin.bottom}
        y2={height - margin.bottom}
      />
      <line
        class="plot-axis"
        x1={margin.left}
        x2={margin.left}
        y1={margin.top}
        y2={height - margin.bottom}
      />

      <g clip-path="url(#plot-clip)">
        <path class="plot-curve" d={curvePath} />
      </g>

      <g class="plot-points">
        {#each graph.points as point}
          <circle
            cx={sx(point.x)}
            cy={sy(point.y)}
            r={point.kind === 'known' ? 6 : 7}
            class="point point-{point.kind}"
          />
          <text x={sx(point.x) + 10} y={sy(point.y) - 10} class="point-label">
            {point.label}
          </text>
        {/each}
      </g>

      <text class="axis-label" x={width - margin.right} y={height - 12} text-anchor="end"> n </text>
    </svg>
  </div>
</figure>
