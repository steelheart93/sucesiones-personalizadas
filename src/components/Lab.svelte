<script lang="ts">
  import { buildTrace, DEFAULT_PRESET, parseExactValue, parseSequence, PRESETS } from '../lib/core';
  import type { Preset, Step, Trace } from '../lib/core';
  import Katex from './Katex.svelte';
  import PolynomialPlot from './PolynomialPlot.svelte';

  type Tab = 'formula' | 'polynomial' | 'steps' | 'differences';

  type Parsed = { trace: Trace; error: null } | { trace: null; error: string };

  let knownInput = $state(DEFAULT_PRESET.known);
  let chosenInput = $state(DEFAULT_PRESET.chosen);
  let mode = $state<'C' | 'P'>(DEFAULT_PRESET.mode);
  let activeTab = $state<Tab>('formula');
  let presetId = $state(DEFAULT_PRESET.id);

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: 'formula', label: 'Fórmula del papel' },
    { id: 'polynomial', label: 'Polinomio' },
    { id: 'steps', label: 'Construcción' },
    { id: 'differences', label: 'Diferencias' },
  ];

  let parsed: Parsed = $derived.by(() => {
    try {
      const known = parseSequence(knownInput);
      const chosen = mode === 'C' ? parseExactValue(chosenInput) : null;
      return { trace: buildTrace(known, chosen), error: null };
    } catch (error) {
      return {
        trace: null,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });

  let trace = $derived(parsed.trace);

  function markCustom(): void {
    presetId = 'custom';
  }

  function handleKnownInput(event: Event): void {
    knownInput = (event.currentTarget as HTMLInputElement).value;
    markCustom();
  }

  function handleChosenInput(event: Event): void {
    chosenInput = (event.currentTarget as HTMLInputElement).value;
    markCustom();
  }

  function setMode(nextMode: 'C' | 'P'): void {
    mode = nextMode;
    if (nextMode === 'C' && chosenInput.trim() === '') {
      chosenInput = '13';
    }
    activeTab = 'formula';
  }

  function applyPreset(preset: Preset): void {
    knownInput = preset.known;
    chosenInput = preset.chosen;
    mode = preset.mode;
    presetId = preset.id;
    activeTab = 'formula';
  }

  function stepLatex(step: Step): string {
    if (step.index === 1) {
      return `P_1(x)=${step.coefficient.toLatex()}`;
    }
    const factors = Array.from({ length: step.index - 1 }, (_, index) => `(x-${index + 1})`).join(
      '',
    );
    return `P_{${step.index}}(x)=P_{${step.index - 1}}(x)+\\left(${step.coefficient.toLatex()}\\right)${factors}`;
  }
</script>

<header class="hero">
  <div class="hero-copy">
    <p class="eyebrow">Laboratorio de comprobación</p>
    <h1>El siguiente número lo eliges tú.</h1>
    <p class="lead">
      La fórmula construye el polinomio que hace verdadera tu elección. Elige una sucesión, elige el
      siguiente término y mira cómo se comprueba.
    </p>
  </div>
  <div class="hero-badge">
    <span class="badge-line">Una forma personal de</span>
    <strong>la interpolación de Newton</strong>
    <span class="badge-small">C = verificar elección · P = continuación natural</span>
  </div>
</header>

<div class="lab-grid">
  <aside class="panel input-panel">
    <div class="panel-heading">
      <span class="step-number">01</span>
      <h2>Tu sucesión</h2>
    </div>

    <label for="known">Términos conocidos</label>
    <input
      id="known"
      value={knownInput}
      oninput={handleKnownInput}
      placeholder="1, 7, 11"
      spellcheck={false}
      autocomplete="off"
    />
    <p class="hint">Separa con comas. Acepta fracciones y decimales.</p>

    <div class="mode-switch" role="group" aria-label="Modo de comprobación">
      <button type="button" class:active={mode === 'C'} onclick={() => setMode('C')}>
        Verificar elección
      </button>
      <button type="button" class:active={mode === 'P'} onclick={() => setMode('P')}>
        Continuación natural
      </button>
    </div>

    {#if mode === 'C'}
      <label for="chosen">Siguiente término que eliges</label>
      <input
        id="chosen"
        value={chosenInput}
        oninput={handleChosenInput}
        placeholder="π, 13, 3/4"
        spellcheck={false}
        autocomplete="off"
      />
      <p class="hint">Puede ser cualquier número: la fórmula lo verificará.</p>
    {:else}
      <div class="chosen-readonly">La fórmula calculará el siguiente término por ti.</div>
    {/if}

    {#if parsed.error}
      <div class="error" role="alert">{parsed.error}</div>
    {/if}

    <div class="preset-list">
      <p class="eyebrow">Ejemplos</p>
      {#each PRESETS as preset}
        <button
          type="button"
          class="preset"
          class:active={presetId === preset.id}
          onclick={() => applyPreset(preset)}
        >
          <strong>{preset.name}</strong>
          <span>{preset.description}</span>
        </button>
      {/each}
    </div>

    <p class="method-note">
      La fórmula es una forma explícita de la interpolación de Newton. La suma empieza en <Katex
        tex="n=1"
      /> porque <Katex tex="\beta_0" /> no está definida.
    </p>
  </aside>

  <main class="main-column">
    {#if trace}
      <section class="panel summary" aria-live="polite">
        <div class="summary-head">
          <div>
            <p class="eyebrow">
              {trace.mode === 'C' ? 'Lectura C · verificador' : 'Lectura P · continuación natural'}
            </p>
            <h2>
              {trace.mode === 'C'
                ? 'La fórmula verifica tu elección'
                : 'La fórmula continúa el polinomio'}
            </h2>
            <p class="summary-copy">
              {#if trace.mode === 'C'}
                Elegiste <strong>{trace.chosen?.toString()}</strong>. La fórmula devuelve
                exactamente ese valor.
              {:else}
                Con los términos conocidos, la fórmula devuelve la continuación polinómica.
              {/if}
            </p>
          </div>
          <div class="result">
            <span class="result-label">resultado</span>
            <Katex tex={`S_{${trace.m}}=${trace.sum.toLatex()}`} display />
          </div>
        </div>

        <ul class="checks">
          {#each trace.checks as check}
            <li class:ok={check.ok} class:bad={!check.ok} title={check.detail}>
              <span class="check-icon">{check.ok ? '✓' : '✗'}</span>
              {check.label}
            </li>
          {/each}
        </ul>

        {#if trace.mode === 'C'}
          <p class="natural-note">
            Si no eligieras, la continuación natural sería
            <strong>{trace.natural.toString()}</strong>.
          </p>
        {:else}
          <p class="natural-note">
            Este valor no es «la regla» de la sucesión: es la continuación del polinomio que pasa
            por los datos.
          </p>
        {/if}
      </section>

      <PolynomialPlot graph={trace.graph} mode={trace.mode} />

      <div class="tabs" role="tablist" aria-label="Vistas de la comprobación">
        {#each tabs as tab}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            class:active={activeTab === tab.id}
            onclick={() => (activeTab = tab.id)}
          >
            {tab.label}
          </button>
        {/each}
      </div>

      <section class="panel tab-panel" role="tabpanel">
        {#if activeTab === 'formula'}
          <div class="section-heading">
            <span class="step-number">02</span>
            <div>
              <h2>La fórmula del papel</h2>
              <p>
                Primero se calculan los coeficientes <Katex tex="\beta_n" /> y luego se suman con el producto
                <Katex tex={'\\prod_{i=1}^{n-1}(i-m)'} />.
              </p>
            </div>
          </div>

          <div class="formula-card">
            <Katex tex={trace.paperLatex} display />
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>n</th>
                  <th><Katex tex="\beta_n" /></th>
                  <th><Katex tex={'\\prod_{i=1}^{n-1}(i-m)'} /></th>
                  <th><Katex tex="\beta_n\cdot\prod" /></th>
                </tr>
              </thead>
              <tbody>
                {#each trace.betas as beta, index}
                  <tr>
                    <td>{index + 1}</td>
                    <td><Katex tex={beta.toLatex()} /></td>
                    <td><Katex tex={trace.products[index].toLatex()} /></td>
                    <td><Katex tex={trace.contributions[index].toLatex()} /></td>
                  </tr>
                {/each}
              </tbody>
              <tfoot>
                <tr>
                  <th colspan="3">suma</th>
                  <th><Katex tex={trace.sum.toLatex()} /></th>
                </tr>
              </tfoot>
            </table>
          </div>

          <p class="fine-print">
            <Katex tex={'\\alpha_j=a_{j+1}'} />. La suma efectiva va de
            <Katex tex="n=1" /> a <Katex tex={`n=${trace.limit}`} />.
          </p>
        {:else if activeTab === 'polynomial'}
          <div class="section-heading">
            <span class="step-number">03</span>
            <div>
              <h2>El polinomio interpolador</h2>
              <p>
                Los coeficientes <Katex tex="c_n" /> son los de Newton. La relación con el papel es <Katex
                  tex={'c_n=(-1)^{n-1}\\beta_n'}
                />.
              </p>
            </div>
          </div>

          <div class="formula-card">
            <Katex tex={`P(x)=${trace.polynomialLatex}`} display />
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>n</th>
                  <th><Katex tex="c_n" /></th>
                  <th><Katex tex="a_n" /></th>
                  <th><Katex tex="P(n)" /></th>
                  <th>¿coincide?</th>
                </tr>
              </thead>
              <tbody>
                {#each trace.coefficients as coefficient, index}
                  <tr>
                    <td>{index + 1}</td>
                    <td><Katex tex={coefficient.toLatex()} /></td>
                    <td><Katex tex={trace.alpha[index].toLatex()} /></td>
                    <td><Katex tex={trace.valuesAtNodes[index].toLatex()} /></td>
                    <td class="good">
                      {trace.valuesAtNodes[index].equals(trace.alpha[index]) ? '✓' : '✗'}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>

          <p class="fine-print">
            El polinomio tiene grado a lo sumo <Katex tex={`${trace.alpha.length - 1}`} />. Por el
            teorema de interpolación, es el único que pasa por estos
            <Katex tex={`${trace.alpha.length}`} /> puntos.
          </p>
        {:else if activeTab === 'steps'}
          <div class="section-heading">
            <span class="step-number">04</span>
            <div>
              <h2>La construcción del video</h2>
              <p>
                Cada paso añade un término que se anula en los índices anteriores. Por eso los
                valores ya conseguidos no se rompen.
              </p>
            </div>
          </div>

          <div class="steps">
            {#each trace.steps as step}
              <article class="step-card">
                <header>
                  <span class="step-index">Paso {step.index}</span>
                  <h3>Fijar <Katex tex={`a_{${step.index}}`} /></h3>
                </header>

                <p>
                  Objetivo: <Katex
                    tex={`P_{${step.index}}(${step.index})=${step.target.toLatex()}`}
                  />.
                  {#if step.index === 1}
                    Este es el primer término; no hay índices anteriores.
                  {:else}
                    El término nuevo vale <Katex tex="0" /> en
                    <Katex tex={`x=1,\\dots,${step.index - 1}`} />.
                  {/if}
                </p>

                <div class="step-formula">
                  <Katex tex={stepLatex(step)} display />
                </div>

                <p class="step-detail">
                  En <Katex tex={`x=${step.index}`} />, el producto vale
                  <Katex tex={step.basisAtNode.toLatex()} />, así que
                  <Katex tex={`c_{${step.index}}=${step.coefficient.toLatex()}`} />.
                </p>

                <div class="table-wrap compact">
                  <table>
                    <thead>
                      <tr>
                        <th>x</th>
                        {#each Array.from({ length: trace.m }, (_, index) => index + 1) as node}
                          <th class:target-column={node === step.index}>{node}</th>
                        {/each}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th><Katex tex={`P_{${step.index}}`} /></th>
                        {#each step.valuesAtNodes as value, index}
                          <td class:target-column={index + 1 === step.index}>
                            <Katex tex={value.toLatex()} />
                          </td>
                        {/each}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </article>
            {/each}
          </div>
        {:else}
          <div class="section-heading">
            <span class="step-number">05</span>
            <div>
              <h2>El triángulo de diferencias</h2>
              <p>
                La primera celda de cada fila es la diferencia que alimenta el coeficiente de
                Newton. La diagonal marcada es la que usa la fórmula.
              </p>
            </div>
          </div>

          <div class="table-wrap">
            <table class="difference-table">
              <thead>
                <tr>
                  <th>orden</th>
                  {#each trace.alpha as _value, index}
                    <th>{index + 1}</th>
                  {/each}
                </tr>
              </thead>
              <tbody>
                {#each trace.differences as row, rowIndex}
                  <tr>
                    <th><Katex tex={`\\Delta^{${rowIndex}}`} /></th>
                    {#each row as value, valueIndex}
                      <td class:key-cell={valueIndex === 0}>
                        <Katex tex={value.toLatex()} />
                      </td>
                    {/each}
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>

          <p class="fine-print">
            La diagonal <Katex tex={'\\Delta^{n-1}a_1'} /> dividida por
            <Katex tex="(n-1)!" /> da los coeficientes <Katex tex="c_n" />.
          </p>
        {/if}
      </section>
    {:else}
      <section class="panel error-panel" role="alert">
        <span class="step-number">!</span>
        <div>
          <h2>Revisa los datos</h2>
          <p>{parsed.error}</p>
        </div>
      </section>
    {/if}

    <footer class="lab-footer">
      <p>
        Aritmética exacta con fracciones. <Katex tex="\pi" /> se trata como símbolo, no como una aproximación.
      </p>
      <p>
        Una forma personal de la interpolación de Newton. No predice la regla de la sucesión:
        construye y verifica una elección.
      </p>
    </footer>
  </main>
</div>

<section class="explainer">
  <article class="panel explainer-card">
    <span class="explainer-letter">C</span>
    <h2>Verificar una elección</h2>
    <p>
      Tú eliges el siguiente término. La fórmula no lo adivina: comprueba que el polinomio pasa por
      todos los datos y por tu elección.
    </p>
  </article>
  <article class="panel explainer-card">
    <span class="explainer-letter">P</span>
    <h2>Continuar el polinomio</h2>
    <p>
      Si no eliges, la fórmula devuelve la continuación polinómica. Es una continuación posible, no
      «la regla» de la sucesión.
    </p>
  </article>
  <article class="panel explainer-card">
    <span class="explainer-letter">N</span>
    <h2>La conexión con Newton</h2>
    <p>
      Los coeficientes son diferencias finitas. La fórmula es una forma personal de la interpolación
      de Newton, un resultado clásico del siglo XVII.
    </p>
  </article>
</section>
