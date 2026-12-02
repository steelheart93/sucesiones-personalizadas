import { describe, expect, it } from 'vitest';
import {
  ExactValue,
  Fraction,
  beta,
  buildTrace,
  differences,
  latexNewtonPolynomial,
  newtonCoefficients,
  newtonValueAt,
  parseExactValue,
  parseSequence,
  predictNatural,
  productPositive,
  productSigned,
  verifyChosen,
  videoValueAt,
} from './index';

function V(n: number): ExactValue {
  return ExactValue.rational(BigInt(n));
}

function P(): ExactValue {
  return ExactValue.pi();
}

function expectValue(actual: ExactValue, expected: ExactValue): void {
  expect(actual.equals(expected)).toBe(true);
  if (!actual.equals(expected)) {
    throw new Error(`Se esperaba ${expected.toString()}, se obtuvo ${actual.toString()}`);
  }
}

describe('fracciones', () => {
  it('normaliza signos y simplifica', () => {
    expect(new Fraction(6n, -8n).toString()).toBe('-3/4');
    expect(new Fraction(10n, 5n).toString()).toBe('2');
  });

  it('suma, resta, multiplica y divide de forma exacta', () => {
    const a = new Fraction(1n, 3n);
    const b = new Fraction(1n, 6n);
    expect(a.add(b).toString()).toBe('1/2');
    expect(a.sub(b).toString()).toBe('1/6');
    expect(a.mul(b).toString()).toBe('1/18');
    expect(a.div(b).toString()).toBe('2');
  });

  it('parsea enteros, fracciones y decimales', () => {
    expect(parseExactValue('7').toString()).toBe('7');
    expect(parseExactValue('3/4').toString()).toBe('3/4');
    expect(parseExactValue('-2.5').toString()).toBe('-5/2');
    expect(parseExactValue('π').toString()).toBe('π');
    expect(parseExactValue('2π').toString()).toBe('2π');
    expect(parseExactValue('-π').toString()).toBe('-π');
  });

  it('parsea secuencias separadas por comas o espacios', () => {
    expect(parseSequence('1, 7, 11').map(String)).toEqual(['1', '7', '11']);
    expect(parseSequence('1 7 11').length).toBe(3);
    expect(() => parseSequence('')).toThrow();
  });
});

describe('fórmula del papel', () => {
  it('beta no está definida en n=0', () => {
    expect(() => beta(0, [V(1), V(7)])).toThrow();
  });

  it('calcula los productos con signo', () => {
    expect(productSigned(1, 4).toString()).toBe('1');
    expect(productSigned(2, 4).toString()).toBe('-3');
    expect(productSigned(3, 4).toString()).toBe('6');
    expect(productSigned(4, 4).toString()).toBe('-6');
    expect(productPositive(2, 4).toString()).toBe('3');
  });

  it('verifica el ejemplo del video: 1, 7, 11, π', () => {
    const alpha = [V(1), V(7), V(11), P()];
    expectValue(verifyChosen(alpha), P());
    expectValue(beta(4, alpha), new ExactValue(new Fraction(13n, 6n), new Fraction(-1n, 6n)));
  });

  it('predice la continuación natural 13 para 1, 7, 11', () => {
    expectValue(predictNatural([V(1), V(7), V(11)]), V(13));
    expectValue(newtonValueAt([V(1), V(7), V(11)], 4), V(13));
  });

  it('coincide con Newton en diez sucesiones', () => {
    const cases: Array<{ alpha: number[]; expected: number }> = [
      { alpha: [1, 7, 11], expected: 13 },
      { alpha: [1, 2, 4, 8], expected: 15 },
      { alpha: [1, 1, 2, 3, 5], expected: 11 },
      { alpha: [2, 3, 5, 7, 11], expected: 22 },
      { alpha: [1, 4, 9, 16], expected: 25 },
      { alpha: [3, 3, 3, 3], expected: 3 },
      { alpha: [5, 8, 11, 14], expected: 17 },
      { alpha: [2, 6, 18, 54], expected: 130 },
      { alpha: [0, 1, 4, 9], expected: 16 },
      { alpha: [1, 2, 6, 24], expected: 67 },
    ];

    for (const testCase of cases) {
      const known = testCase.alpha.map(V);
      expectValue(predictNatural(known), V(testCase.expected));
      expectValue(predictNatural(known), newtonValueAt(known, known.length + 1));
    }
  });

  it('verifica cualquier L elegido', () => {
    const known = [V(1), V(7), V(11)];
    for (const chosen of [V(13), V(0), V(-4), new Fraction(2n, 3n)].map((value) =>
      value instanceof ExactValue ? value : ExactValue.rational(value),
    )) {
      expectValue(verifyChosen([...known, chosen]), chosen);
    }
  });

  it('relaciona los coeficientes de Newton con beta', () => {
    const alpha = [V(1), V(7), V(11), P()];
    const coefficients = newtonCoefficients(alpha);
    for (let n = 1; n <= alpha.length; n++) {
      const expected = beta(n, alpha).mulF(new Fraction(n % 2 === 0 ? -1n : 1n));
      expectValue(coefficients[n - 1], expected);
    }
  });

  it('la construcción del video coincide con la fórmula', () => {
    const alpha = [V(1), V(7), V(11), P()];
    expectValue(videoValueAt(alpha, 4), P());
    expectValue(videoValueAt(alpha, 4), verifyChosen(alpha));
  });

  it('produce 40 casos aleatorios correctos', () => {
    let seed = 20261202;
    const random = () => {
      seed = (1103515245 * seed + 12345) % 2147483648;
      return seed;
    };

    for (let test = 0; test < 40; test++) {
      const length = 3 + (random() % 4);
      const known = Array.from({ length }, () => V((random() % 21) - 10));
      const chosen = V((random() % 21) - 10);
      const withChosen = [...known, chosen];

      expectValue(verifyChosen(withChosen), chosen);
      expectValue(predictNatural(known), newtonValueAt(known, known.length + 1));
      expectValue(videoValueAt(withChosen, withChosen.length), chosen);

      const trace = buildTrace(known, chosen);
      expect(trace.checks.every((check) => check.ok)).toBe(true);
    }
  });
});

describe('trazas para la app', () => {
  it('construye la traza C del video', () => {
    const trace = buildTrace([V(1), V(7), V(11)], P());
    expect(trace.mode).toBe('C');
    expect(trace.m).toBe(4);
    expectValue(trace.sum, P());
    expectValue(trace.natural, V(13));
    expect(trace.steps.length).toBe(4);
    expect(trace.graph.points.length).toBe(4);
    expect(trace.checks.every((check) => check.ok)).toBe(true);
    expect(trace.polynomialLatex).toContain('\\pi');
  });

  it('construye la traza P de Fibonacci', () => {
    const trace = buildTrace([V(1), V(1), V(2), V(3), V(5)], null);
    expect(trace.mode).toBe('P');
    expect(trace.m).toBe(6);
    expectValue(trace.sum, V(11));
    expectValue(trace.natural, V(11));
    expect(trace.checks.every((check) => check.ok)).toBe(true);
  });

  it('en C, muestra la alternativa natural aunque elijamos otro valor', () => {
    const trace = buildTrace([V(1), V(1), V(2), V(3), V(5)], V(8));
    expectValue(trace.sum, V(8));
    expectValue(trace.natural, V(11));
    expect(trace.checks.every((check) => check.ok)).toBe(true);
  });

  it('construye el triángulo de diferencias', () => {
    const rows = differences([V(1), V(7), V(11), V(13)]);
    expect(rows.map((row) => row.map(String))).toEqual([
      ['1', '7', '11', '13'],
      ['6', '4', '2'],
      ['-2', '-2'],
      ['0'],
    ]);
  });

  it('genera LaTeX sin valores indefinidos', () => {
    const trace = buildTrace([V(1), V(7), V(11)], P());
    const latex = latexNewtonPolynomial(trace.coefficients);
    expect(latex.length).toBeGreaterThan(0);
    expect(latex).not.toContain('undefined');
  });
});
