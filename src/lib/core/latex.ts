import type { ExactValue } from './value';
import type { Trace } from './trace';

function joinTerms(terms: string[]): string {
  if (terms.length === 0) return '0';
  return terms.reduce((result, term, index) => {
    if (index === 0) return term;
    return term.startsWith('-') ? `${result} - ${term.slice(1)}` : `${result} + ${term}`;
  }, '');
}

/** P(x) = Σ c_j ∏(x-i), en forma de Newton. */
export function latexNewtonPolynomial(coefficients: ExactValue[], variable = 'x'): string {
  const terms: string[] = [];

  for (let j = 1; j <= coefficients.length; j++) {
    const coefficient = coefficients[j - 1];
    if (coefficient.isZero()) continue;

    const factors: string[] = [];
    for (let i = 1; i <= j - 1; i++) {
      factors.push(`\\left(${variable}-${i}\\right)`);
    }

    terms.push(`${coefficient.toLatex()}${factors.join('')}`);
  }

  return joinTerms(terms);
}

export function latexPaperFormula(): string {
  return [
    'S_m=\\sum_{n=1}^{m}\\beta_n\\prod_{i=1}^{n-1}(i-m)',
    '\\beta_n=\\frac{\\sum_{j=0}^{n-1}(-1)^j\\binom{n-1}{j}\\alpha_j}{(n-1)!}',
  ].join(',\\qquad');
}

export function latexNewtonFormula(): string {
  return [
    'P(x)=\\sum_{j=1}^{m}c_j\\prod_{i=1}^{j-1}(x-i)',
    'c_j=\\frac{\\Delta^{j-1}a_1}{(j-1)!}',
  ].join(',\\qquad');
}

export function latexCoefficientRelation(): string {
  return 'c_n=(-1)^{n-1}\\beta_n';
}

export function latexSequence(values: ExactValue[]): string {
  return `\\left[${values.map((value) => value.toLatex()).join(',\\;')}\\right]`;
}

export function latexPaperSubstitution(trace: Trace): string {
  const terms = trace.betas.map((beta, index) => {
    const n = index + 1;
    const product = trace.products[index];
    return `\\underbrace{${beta.toLatex()}}_{\\beta_{${n}}}\\cdot\\underbrace{${product.toLatex()}}_{\\prod(i-${trace.m})}`;
  });
  return `S_{${trace.m}}=${terms.join('+')}=${trace.sum.toLatex()}`;
}
