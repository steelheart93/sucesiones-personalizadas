import type { ExactValue } from './value';
import type { Fraction } from './fraction';

export type Mode = 'C' | 'P';

export interface PaperRow {
  n: number;
  beta: ExactValue;
  product: Fraction;
  contribution: ExactValue;
}

export interface Step {
  index: number;
  target: ExactValue;
  previousValueAtNode: ExactValue;
  basisAtNode: Fraction;
  coefficient: ExactValue;
  newTermAtNode: ExactValue;
  coefficients: ExactValue[];
  valuesAtNodes: ExactValue[];
}

export interface Check {
  label: string;
  ok: boolean;
  detail: string;
}

export interface GraphPoint {
  x: number;
  y: number;
  kind: 'known' | 'chosen' | 'natural';
  label: string;
}

export interface GraphSample {
  x: number;
  y: number;
}

export interface GraphData {
  coefficients: number[];
  points: GraphPoint[];
  samples: GraphSample[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface Trace {
  mode: Mode;
  known: ExactValue[];
  chosen: ExactValue | null;
  alpha: ExactValue[];
  m: number;
  limit: number;
  betas: ExactValue[];
  products: Fraction[];
  contributions: ExactValue[];
  sum: ExactValue;
  natural: ExactValue;
  coefficients: ExactValue[];
  valuesAtNodes: ExactValue[];
  differences: ExactValue[][];
  steps: Step[];
  checks: Check[];
  graph: GraphData;
  polynomialLatex: string;
  paperLatex: string;
}
