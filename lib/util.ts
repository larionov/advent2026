import { readFileSync } from 'node:fs';

export type Grid<T> = T[][];
export type Loc = [row: number, col: number];

export const readInput = (): string =>
  readFileSync(0, 'utf8').replace(/\r/g, '').replace(/\n+$/, '');

export const lines = (s: string): string[] => s.split('\n');

export const ints = (s: string): number[] =>
  (s.match(/-?\d+/g) ?? []).map(Number);

export const toGrid = (s: string): Grid<string> =>
  lines(s).map((l) => l.split(''));

export const h = (...v: (string | number)[]): string => v.join('_');

export function* range(from: number, to: number): Generator<number> {
  for (let i = from; i < to; i++) yield i;
}

export const neighbors4 = ([r, c]: Loc): Loc[] => [
  [r - 1, c],
  [r, c - 1],
  [r, c + 1],
  [r + 1, c],
];

export const neighbors8 = ([r, c]: Loc): Loc[] => [
  [r - 1, c - 1],
  [r - 1, c],
  [r - 1, c + 1],
  [r, c - 1],
  [r, c + 1],
  [r + 1, c - 1],
  [r + 1, c],
  [r + 1, c + 1],
];

export const inBounds = <T>(grid: Grid<T>, [r, c]: Loc): boolean =>
  0 <= r && r < grid.length && 0 <= c && c < grid[r].length;
