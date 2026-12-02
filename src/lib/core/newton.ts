import { Fraction, binomial, factorial } from './fraction';
import { ExactValue } from './value';
import type { Check, GraphData, GraphPoint, GraphSample, Mode, Step, Trace } from './trace';
import { latexNewtonPolynomial, latexPaperFormula } from './latex';

function sign(k: number): bigint {
  return k % 2 === 0 ? 1n : -1n;
}

/** β_n del papel, con α_j = a_{j+1}. */
export function beta(n: number, alpha: ExactValue[]): ExactValue {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error('β_n no está definida para n < 1: aparece (n−1)!.');
  }
  let sum = ExactValue.zero();
  for (let j = 0; j <= n - 1; j++) {
    const coefficient = new Fraction(sign(j) * binomial(n - 1, j));
    sum = sum.add(alpha[j].mulF(coefficient));
  }
  return sum.divF(new Fraction(factorial(n - 1)));
}

/** ∏_{i=1}^{n-1} (i − m). */
export function productSigned(n: number, m: number): Fraction {
  let result = Fraction.one();
  for (let i = 1; i <= n - 1; i++) {
    result = result.mul(new Fraction(BigInt(i - m)));
  }
  return result;
}

/** ∏_{i=1}^{n-1} (m − i), la variante con signo opuesto. */
export function productPositive(n: number, m: number): Fraction {
  let result = Fraction.one();
  for (let i = 1; i <= n - 1; i++) {
    result = result.mul(new Fraction(BigInt(m - i)));
  }
  return result;
}

/** Suma del papel. Si alpha no incluye el término elegido, la suma se corta antes. */
export function SFaithful(alpha: ExactValue[], m: number): ExactValue {
  const limit = Math.min(m, alpha.length);
  let sum = ExactValue.zero();
  for (let n = 1; n <= limit; n++) {
    sum = sum.add(beta(n, alpha).mulF(productSigned(n, m)));
  }
  return sum;
}

/** Lectura C: alpha incluye el término elegido; la suma debe devolverlo. */
export function verifyChosen(alphaWithChosen: ExactValue[]): ExactValue {
  return SFaithful(alphaWithChosen, alphaWithChosen.length);
}

/** Lectura P: solo términos conocidos; devuelve la continuación polinómica. */
export function predictNatural(alphaKnown: ExactValue[]): ExactValue {
  return SFaithful(alphaKnown, alphaKnown.length + 1);
}

/** Tabla de diferencias finitas. */
export function differences(alpha: ExactValue[]): ExactValue[][] {
  const rows: ExactValue[][] = [alpha.slice()];
  while (rows[rows.length - 1].length > 1) {
    const previous = rows[rows.length - 1];
    const next: ExactValue[] = [];
    for (let i = 0; i < previous.length - 1; i++) {
      next.push(previous[i + 1].sub(previous[i]));
    }
    rows.push(next);
  }
  return rows;
}

/** Coeficientes c_j = Δ^{j−1}a_1 / (j−1)!. */
export function newtonCoefficients(alpha: ExactValue[]): ExactValue[] {
  const rows = differences(alpha);
  return rows.map((row, j) => row[0].divF(new Fraction(factorial(j))));
}

/** P(x) = Σ c_j ∏(x−i), para x entero. */
export function newtonValueAt(alpha: ExactValue[], x: number): ExactValue {
  const rows = differences(alpha);
  let sum = ExactValue.zero();
  for (let j = 0; j < alpha.length; j++) {
    const coefficient = new Fraction(binomial(x - 1, j));
    sum = sum.add(rows[j][0].mulF(coefficient));
  }
  return sum;
}

/** P(x) construido con los coeficientes de Newton, para x entero. */
export function videoValueAt(alpha: ExactValue[], x: number): ExactValue {
  const coefficients = newtonCoefficients(alpha);
  let sum = ExactValue.zero();
  let product = Fraction.one();
  for (let j = 0; j < coefficients.length; j++) {
    sum = sum.add(coefficients[j].mulF(product));
    product = product.mul(new Fraction(BigInt(x - (j + 1))));
  }
  return sum;
}

/** Evaluación numérica de la forma de Newton, para la gráfica. */
export function evaluateNumeric(coefficients: number[], x: number): number {
  let sum = 0;
  let product = 1;
  for (let j = 0; j < coefficients.length; j++) {
    sum += coefficients[j] * product;
    product *= x - (j + 1);
  }
  return sum;
}

function buildGraph(
  coefficients: ExactValue[],
  known: ExactValue[],
  chosen: ExactValue | null,
  natural: ExactValue,
  m: number,
): GraphData {
  const numericCoefficients = coefficients.map((value) => value.toNumber());
  const points: GraphPoint[] = known.map((value, index) => ({
    x: index + 1,
    y: value.toNumber(),
    kind: 'known',
    label: `a_${index + 1}`,
  }));

  if (chosen) {
    points.push({
      x: m,
      y: chosen.toNumber(),
      kind: 'chosen',
      label: `L = a_${m}`,
    });
  } else {
    points.push({
      x: m,
      y: natural.toNumber(),
      kind: 'natural',
      label: `P(${m})`,
    });
  }

  const xMin = 0.5;
  const xMax = m + 1.5;
  const sampleCount = 240;
  const samples: GraphSample[] = [];
  for (let i = 0; i < sampleCount; i++) {
    const x = xMin + ((xMax - xMin) * i) / (sampleCount - 1);
    samples.push({ x, y: evaluateNumeric(numericCoefficients, x) });
  }

  const pointYs = points.map((point) => point.y);
  const pointMin = Math.min(...pointYs);
  const pointMax = Math.max(...pointYs);
  const pointSpan = Math.max(pointMax - pointMin, 1);
  const visible = samples
    .map((sample) => sample.y)
    .filter(
      (y) => Number.isFinite(y) && y >= pointMin - 2 * pointSpan && y <= pointMax + 2 * pointSpan,
    );

  const rawMin = Math.min(pointMin, ...visible);
  const rawMax = Math.max(pointMax, ...visible);
  const padding = Math.max((rawMax - rawMin) * 0.12, 0.5);

  return {
    coefficients: numericCoefficients,
    points,
    samples,
    xMin,
    xMax,
    yMin: rawMin - padding,
    yMax: rawMax + padding,
  };
}

/**
 * Construye toda la traza de comprobación.
 *
 * - Si `chosen` no es null: lectura C (la fórmula verifica el término elegido).
 * - Si `chosen` es null: lectura P (continuación polinómica natural).
 */
export function buildTrace(known: ExactValue[], chosen: ExactValue | null): Trace {
  if (known.length === 0) throw new Error('Necesito al menos un término conocido.');
  if (known.length > 12) throw new Error('Máximo 12 términos para mantener la tabla legible.');

  const mode: Mode = chosen ? 'C' : 'P';
  const alpha = chosen ? [...known, chosen] : known;
  const m = known.length + 1;
  const limit = chosen ? m : known.length;

  const betas: ExactValue[] = [];
  const products: Fraction[] = [];
  const contributions: ExactValue[] = [];
  let sum = ExactValue.zero();

  for (let n = 1; n <= limit; n++) {
    const betaValue = beta(n, alpha);
    const product = productSigned(n, m);
    const contribution = betaValue.mulF(product);
    betas.push(betaValue);
    products.push(product);
    contributions.push(contribution);
    sum = sum.add(contribution);
  }

  const natural = predictNatural(known);
  const coefficients = newtonCoefficients(alpha);
  const valuesAtNodes = alpha.map((_, index) => newtonValueAt(alpha, index + 1));
  const steps: Step[] = [];

  for (let j = 1; j <= limit; j++) {
    const prefix = alpha.slice(0, j);
    const coefficientsAtStep = newtonCoefficients(prefix);
    const previousValueAtNode =
      j === 1 ? ExactValue.zero() : newtonValueAt(alpha.slice(0, j - 1), j);
    const basisAtNode = new Fraction(factorial(j - 1));
    const coefficient = coefficientsAtStep[j - 1];
    const newTermAtNode = coefficient.mulF(basisAtNode);
    const values = Array.from({ length: m }, (_, index) => newtonValueAt(prefix, index + 1));

    steps.push({
      index: j,
      target: alpha[j - 1],
      previousValueAtNode,
      basisAtNode,
      coefficient,
      newTermAtNode,
      coefficients: coefficientsAtStep,
      valuesAtNodes: values,
    });
  }

  const target = chosen ?? natural;
  const checks: Check[] = [
    {
      label:
        mode === 'C'
          ? 'La fórmula devuelve el término elegido'
          : 'La fórmula devuelve la continuación natural',
      ok: sum.equals(target),
      detail: `S_${m} = ${sum.toString()} y el objetivo es ${target.toString()}.`,
    },
    {
      label: 'El polinomio pasa por todos los términos',
      ok: valuesAtNodes.every((value, index) => value.equals(alpha[index])),
      detail: valuesAtNodes
        .map((value, index) => `P(${index + 1}) = ${value.toString()}`)
        .join(', '),
    },
    {
      label: 'La construcción del video coincide con la fórmula',
      ok: videoValueAt(alpha, m).equals(sum),
      detail: `Construcción: ${videoValueAt(alpha, m).toString()}; fórmula: ${sum.toString()}.`,
    },
    {
      label: 'Los coeficientes de Newton coinciden con β',
      ok: coefficients.every((coefficient, index) =>
        coefficient.equals(beta(index + 1, alpha).mulF(new Fraction(sign(index)))),
      ),
      detail: 'Coeficientes de Newton y transformada del papel, comparados término a término.',
    },
  ];

  return {
    mode,
    known,
    chosen,
    alpha,
    m,
    limit,
    betas,
    products,
    contributions,
    sum,
    natural,
    coefficients,
    valuesAtNodes,
    differences: differences(alpha),
    steps,
    checks,
    graph: buildGraph(coefficients, known, chosen, natural, m),
    polynomialLatex: latexNewtonPolynomial(coefficients),
    paperLatex: latexPaperFormula(),
  };
}

export type { Check, GraphData, GraphPoint, GraphSample, Mode, Step, Trace };
