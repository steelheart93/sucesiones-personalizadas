/**
 * Aritmética exacta con fracciones.
 *
 * Todo el núcleo matemático usa BigInt para evitar errores de coma flotante.
 * Las fracciones se normalizan al construirlas: denominador positivo y sin
 * factores comunes.
 */

function gcd(a: bigint, b: bigint): bigint {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a === 0n ? 1n : a;
}

export class Fraction {
  readonly num: bigint;
  readonly den: bigint;

  constructor(numerator: bigint, denominator: bigint = 1n) {
    if (denominator === 0n) throw new Error('El denominador no puede ser cero.');
    if (denominator < 0n) {
      numerator = -numerator;
      denominator = -denominator;
    }
    const divisor = gcd(numerator, denominator);
    this.num = numerator / divisor;
    this.den = denominator / divisor;
  }

  static zero(): Fraction {
    return new Fraction(0n);
  }

  static one(): Fraction {
    return new Fraction(1n);
  }

  static from(value: bigint | number | Fraction): Fraction {
    if (value instanceof Fraction) return value;
    if (typeof value === 'bigint') return new Fraction(value);
    if (typeof value === 'number') {
      if (!Number.isInteger(value)) {
        throw new Error(`No es un entero: ${value}. Usa una fracción o un decimal.`);
      }
      return new Fraction(BigInt(value));
    }
    throw new Error(`No se puede convertir a fracción: ${String(value)}`);
  }

  add(other: Fraction): Fraction {
    return new Fraction(this.num * other.den + other.num * this.den, this.den * other.den);
  }

  sub(other: Fraction): Fraction {
    return new Fraction(this.num * other.den - other.num * this.den, this.den * other.den);
  }

  mul(other: Fraction): Fraction {
    return new Fraction(this.num * other.num, this.den * other.den);
  }

  div(other: Fraction): Fraction {
    if (other.num === 0n) throw new Error('No se puede dividir por cero.');
    return new Fraction(this.num * other.den, this.den * other.num);
  }

  neg(): Fraction {
    return new Fraction(-this.num, this.den);
  }

  abs(): Fraction {
    return this.num < 0n ? this.neg() : this;
  }

  isZero(): boolean {
    return this.num === 0n;
  }

  isInteger(): boolean {
    return this.den === 1n;
  }

  isNegative(): boolean {
    return this.num < 0n;
  }

  equals(other: Fraction): boolean {
    return this.num === other.num && this.den === other.den;
  }

  toNumber(): number {
    return Number(this.num) / Number(this.den);
  }

  /** Representación para depuración: 3/4, -2, 0. */
  toString(): string {
    return this.den === 1n ? `${this.num}` : `${this.num}/${this.den}`;
  }

  /** Representación para KaTeX. */
  toLatex(): string {
    if (this.den === 1n) return `${this.num}`;
    if (this.num < 0n) {
      return `-\\frac{${-this.num}}{${this.den}}`;
    }
    return `\\frac{${this.num}}{${this.den}}`;
  }
}

export const ZERO = Fraction.zero();
export const ONE = Fraction.one();

/** Convierte "3", "-2", "3/4" o "-2.5" en una fracción exacta. */
export function parseFraction(input: string): Fraction {
  const text = input.trim();
  if (text === '') throw new Error('Falta un número.');

  const fractionMatch = text.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (fractionMatch) {
    const numerator = BigInt(fractionMatch[1]);
    const denominator = BigInt(fractionMatch[2]);
    if (denominator === 0n) throw new Error('El denominador no puede ser cero.');
    return new Fraction(numerator, denominator);
  }

  const decimalMatch = text.match(/^(-?)(\d+)(?:\.(\d+))?$/);
  if (decimalMatch) {
    const sign = decimalMatch[1] === '-' ? -1n : 1n;
    const whole = decimalMatch[2];
    const decimals = decimalMatch[3] ?? '';
    const denominator = 10n ** BigInt(decimals.length);
    const numerator = sign * BigInt(whole + decimals);
    return new Fraction(numerator, denominator);
  }

  throw new Error(`Número no válido: «${input}». Usa enteros, fracciones o decimales.`);
}

export function factorial(n: number): bigint {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Factorial no válido: ${n}.`);
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}

export function binomial(n: number, k: number): bigint {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || k > n) return 0n;
  let result = 1n;
  for (let i = 1n; i <= BigInt(k); i++) {
    result = (result * (BigInt(n) - BigInt(k) + i)) / i;
  }
  return result;
}
