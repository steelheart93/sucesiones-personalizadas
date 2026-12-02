import { Fraction, parseFraction } from './fraction';

/**
 * Un valor exacto de la forma a + b·π, con a y b fracciones.
 *
 * Es suficiente para este proyecto: el término elegido puede ser racional
 * (b = 0) o π (a = 0, b = 1), y las operaciones de la fórmula nunca producen
 * π² porque solo se multiplican valores por fracciones.
 */
export class ExactValue {
  readonly re: Fraction;
  readonly pi: Fraction;

  constructor(real: Fraction = Fraction.zero(), pi: Fraction = Fraction.zero()) {
    this.re = real;
    this.pi = pi;
  }

  static zero(): ExactValue {
    return new ExactValue();
  }

  static rational(value: Fraction | bigint | number): ExactValue {
    return new ExactValue(Fraction.from(value as bigint | number | Fraction), Fraction.zero());
  }

  static pi(): ExactValue {
    return new ExactValue(Fraction.zero(), Fraction.one());
  }

  add(other: ExactValue): ExactValue {
    return new ExactValue(this.re.add(other.re), this.pi.add(other.pi));
  }

  sub(other: ExactValue): ExactValue {
    return new ExactValue(this.re.sub(other.re), this.pi.sub(other.pi));
  }

  mulF(fraction: Fraction): ExactValue {
    return new ExactValue(this.re.mul(fraction), this.pi.mul(fraction));
  }

  divF(fraction: Fraction): ExactValue {
    return new ExactValue(this.re.div(fraction), this.pi.div(fraction));
  }

  neg(): ExactValue {
    return new ExactValue(this.re.neg(), this.pi.neg());
  }

  isZero(): boolean {
    return this.re.isZero() && this.pi.isZero();
  }

  equals(other: ExactValue): boolean {
    return this.re.equals(other.re) && this.pi.equals(other.pi);
  }

  toNumber(): number {
    return this.re.toNumber() + this.pi.toNumber() * Math.PI;
  }

  /** Texto plano para tablas y mensajes. */
  toString(): string {
    const term = (coefficient: Fraction): string => {
      if (coefficient.equals(Fraction.one())) return 'π';
      if (coefficient.equals(Fraction.one().neg())) return '-π';
      if (coefficient.den === 1n) return `${coefficient.num}π`;
      return `${coefficient}π`;
    };

    if (this.pi.isZero()) return this.re.toString();
    if (this.re.isZero()) return term(this.pi);
    if (this.pi.isNegative()) {
      return `${this.re} - ${term(this.pi.neg())}`;
    }
    return `${this.re} + ${term(this.pi)}`;
  }

  /** Representación para KaTeX. */
  toLatex(): string {
    const piTerm = (coefficient: Fraction): string => {
      if (coefficient.equals(Fraction.one())) return '\\pi';
      if (coefficient.equals(Fraction.one().neg())) return '-\\pi';
      if (coefficient.den === 1n) return `${coefficient.num}\\pi`;
      if (coefficient.num < 0n) {
        return `-\\frac{${-coefficient.num}}{${coefficient.den}}\\pi`;
      }
      return `\\frac{${coefficient.num}}{${coefficient.den}}\\pi`;
    };

    if (this.pi.isZero()) return this.re.toLatex();
    if (this.re.isZero()) return piTerm(this.pi);
    if (this.pi.isNegative()) {
      return `${this.re.toLatex()} - ${piTerm(this.pi.neg())}`;
    }
    return `${this.re.toLatex()} + ${piTerm(this.pi)}`;
  }
}

export const ZERO_VALUE = ExactValue.zero();

/**
 * Acepta enteros, fracciones, decimales y múltiplos de π:
 * "7", "3/4", "-2.5", "π", "pi", "-π", "2π", "2*pi", "(3/4)π".
 */
export function parseExactValue(input: string): ExactValue {
  const raw = input.trim();
  if (raw === '') throw new Error('Falta el valor.');

  const normalized = raw.replace(/π/g, 'pi').replace(/\s+/g, '').replace(/\*/g, '').toLowerCase();

  if (normalized === 'pi') return ExactValue.pi();
  if (normalized === '-pi') return ExactValue.pi().neg();
  if (normalized === '+pi') return ExactValue.pi();

  if (normalized.includes('pi')) {
    const coefficientText = normalized.replace(/pi$/, '').replace(/[()]/g, '');
    if (coefficientText === '' || coefficientText === '+') return ExactValue.pi();
    if (coefficientText === '-') return ExactValue.pi().neg();
    const coefficient = parseFraction(coefficientText);
    return new ExactValue(Fraction.zero(), coefficient);
  }

  return ExactValue.rational(parseFraction(raw));
}

/** Separa "1, 7, 11" en tres valores exactos. */
export function parseSequence(input: string, maxTerms = 12): ExactValue[] {
  const parts = input
    .split(/[,;\s]+/)
    .map((part) => part.trim())
    .filter((part) => part !== '');

  if (parts.length === 0) throw new Error('Escribe al menos un término.');
  if (parts.length > maxTerms) {
    throw new Error(`Máximo ${maxTerms} términos para mantener la tabla legible.`);
  }

  return parts.map((part, index) => {
    try {
      return parseExactValue(part);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Término ${index + 1}: ${message}`);
    }
  });
}

export function valuesToNumbers(values: ExactValue[]): number[] {
  return values.map((value) => value.toNumber());
}
