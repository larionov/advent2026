import { lines, readInput, toGrid } from '../lib/util.ts';
import { Queue } from '@datastructures-js/queue';

//type Cell = {r: Number, c: Number};
type T =
  | { ord: 0; t: number; l: number }
  | { ord: 1; t: number; l: number; r: number }
  | { ord: 2; t: number; l: number; b: number; r: number };

const input = toGrid(readInput());
console.log({ input });
const w = input[0].length;
const h = input.length;
//const visited = new Map<Cell>();
const q = new Queue<T>();

for (let row = 0; row < input.length; row++) {
  for (let col = 0; col < input.length; col++) {
    if (input[row][col] === '#') q.push({ t: row, l: col, ord: 0 });
  }
}

const res = [];
while (q.size()) {
  const cur = q.pop()!;
  const ord = cur.ord;
  console.log({ cur });
  // lookin gright
  if (ord === 0) {
    const { l, t } = cur;
    for (let i = l + 1; i < w; i++) {
      if (input[t][i] === '#') {
        q.push({ l, t, r: i, ord: 1 });
      }
    }
  }

  // looking down
  if (ord === 1) {
    const { t, l, r } = cur;
    //for (let i = t + 1; i < h - 1; i++) {
    {
      const side = r - l + 1;
      console.log({ t, l, r, side });
      const i = t + side - 1;
      if (i < h && input[i][r] === '#') {
        q.push({ l, t, r, b: i, ord: 2 });
      }
    }
  }

  // looking left
  if (ord === 2) {
    const { t, l, b, r } = cur;
    if (input[b][l] === '#') res.push({ t, l, b, r });
  }
}
console.log(q.toArray());
console.log({ res }, res.length);
