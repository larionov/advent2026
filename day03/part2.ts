import { lines, readInput, toGrid } from '../lib/util.ts';
import { Queue } from '@datastructures-js/queue';

//type Cell = {r: Number, c: Number};
type Angle = [opp: number, adj: number];
type Point = [r: number, c: number];
type T =
  | { ord: 0; p0: Point }
  | { ord: 1; p0: Point; p1: Point; angle: Angle }
  | { ord: 2; p0: Point; p1: Point; p2: Point; angle: Angle };

const drawSquare = (points: Point[], w: number, h: number) => {
  const res = [];
  for (let r = 0; r < h; r++) {
    const row = [];
    for (let c = 0; c < w; c++) {
      if (points.find((p) => p[0] == r && p[1] == c)) {
        row.push('#');
      } else {
        row.push('.');
      }
    }
    res.push(row.join(''));
  }
  return res.join('\n');
};

const input = toGrid(readInput());
console.log({ input });
const w = input[0].length;
const h = input.length;
//const visited = new Map<Cell>();
const q = new Queue<T>();

for (let row = 0; row < input.length; row++) {
  for (let col = 0; col < input.length; col++) {
    if (input[row][col] === '#') q.push({ p0: [row, col], ord: 0 });
  }
}

const res = new Set<string>();
while (q.size()) {
  const cur = q.pop()!;
  const ord = cur.ord;
  console.log({ cur });

  if (ord === 0) {
    const { p0 } = cur;
    const [t, l] = p0;
    for (let i = l; i < w; i++) {
      for (let j = t; j < h; j++) {
        if (input[j][i] === '#' && !(t == j && l == i)) {
          const p1: Point = [j, i];
          q.push({ p0, p1, ord: 1, angle: [j - t, i - l] });
        }
      }
    }
  }

  // looking down
  if (ord === 1) {
    const { p0, p1, angle } = cur;
    //for (let i = t + 1; i < h - 1; i++) {
    {
      const p2: Point = [p1[0] + angle[1], p1[1] - angle[0]];

      if (
        p2[0] >= 0 &&
        p2[1] >= 0 &&
        p2[0] < h &&
        p2[1] < w &&
        input[p2[0]][p2[1]] === '#'
      ) {
        q.push({ p0, p1, p2, ord: 2, angle });
      }
    }
  }

  // looking left
  if (ord === 2) {
    const { p0, p1, p2, angle } = cur;
    const p3: Point = [p2[0] - angle[0], p2[1] - angle[1]];
    if (
      p3[0] >= 0 &&
      p3[1] >= 0 &&
      p3[0] < h &&
      p3[1] < w &&
      input[p3[0]][p3[1]] === '#'
    ) {
      console.log(drawSquare([p0, p1, p2, p3], w, h));
      res.add(
        JSON.stringify(
          [p0, p1, p2, p3].sort((a, b) => {
            if (a[0] == b[0]) {
              return a[1] - b[1];
            } else {
              return a[0] - b[0];
            }
          }),
        ),
      );
    }
  }
}
for (let r of res) {
  console.log({ r });
}
console.log(q.toArray());
console.log(res.size);
