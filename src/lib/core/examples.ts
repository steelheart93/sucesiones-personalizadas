import type { Mode } from './trace';

export interface Preset {
  id: string;
  name: string;
  description: string;
  known: string;
  chosen: string;
  mode: Mode;
}

export const PRESETS: Preset[] = [
  {
    id: 'video',
    name: 'El video: 1, 7, 11 → π',
    description: 'El ejemplo original: elegimos π como siguiente término.',
    known: '1, 7, 11',
    chosen: 'π',
    mode: 'C',
  },
  {
    id: 'natural',
    name: 'Continuación natural: 1, 7, 11',
    description: 'Sin elegir: la fórmula devuelve 13, el polinomio de grado 2.',
    known: '1, 7, 11',
    chosen: '',
    mode: 'P',
  },
  {
    id: 'fibonacci',
    name: 'Fibonacci + 8',
    description: 'La fórmula verifica 8, aunque la continuación polinómica sea 11.',
    known: '1, 1, 2, 3, 5',
    chosen: '8',
    mode: 'C',
  },
  {
    id: 'squares',
    name: 'Cuadrados',
    description: 'Aquí la continuación polinómica coincide con la regla: 25.',
    known: '1, 4, 9, 16',
    chosen: '',
    mode: 'P',
  },
  {
    id: 'primes',
    name: 'Primos',
    description: 'La continuación polinómica no es el siguiente primo: da 22, no 13.',
    known: '2, 3, 5, 7, 11',
    chosen: '',
    mode: 'P',
  },
  {
    id: 'geometric',
    name: 'Geométrica',
    description: 'La continuación polinómica da 130, no 162.',
    known: '2, 6, 18, 54',
    chosen: '',
    mode: 'P',
  },
  {
    id: 'constant',
    name: 'Constante',
    description: 'Todos los términos son 3; el polinomio es constante.',
    known: '3, 3, 3, 3',
    chosen: '',
    mode: 'P',
  },
];

export const DEFAULT_PRESET = PRESETS[0];
