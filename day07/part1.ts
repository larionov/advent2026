import { lines, readInput } from '../lib/util.ts';
import { PriorityQueue } from '@datastructures-js/priority-queue';

const input = lines(readInput());
console.log({ input });

type N =
  | { type: 'at'; n: string; x: number; y: number }
  | {
      type: 'from';
      n: string;
      from: string;
      x: number;
      y: number;
    }
  | { type: 'between'; n: string; a: string; b: string };

type M = Map<string, N>;

const g: M = new Map();
for (let p of input) {
  let n: N;
  let m: RegExpMatchArray | null;
  if ((m = p.match(/(\w+) is at (\d+),(\d+)/))) {
    n = {
      type: 'at',
      n: m[1],
      x: parseInt(m[2], 10),
      y: parseInt(m[3], 10),
    };
  } else if ((m = p.match(/(\w+) is ([-+]\d+),([-+]\d+) from (\w+)/))) {
    n = {
      type: 'from',
      n: m[1],
      x: parseInt(m[2], 10),
      y: parseInt(m[3], 10),
      from: m[4],
    };
  } else if ((m = p.match(/(\w+) is between (\w+) and (\w+)/))) {
    n = { type: 'between', n: m[1], a: m[2], b: m[3] };
  } else {
    console.error("can't parse", p);
    break;
  }
  g.set(n.n, n);
}
console.log({ g });

const q = new PriorityQueue<{ n: N; order: number }>(
  (a, b): number => a.order - b.order,
);
q.push({ n: g.get('SHOVEL')!, order: 0 });
while (q.size()) {
  const { n: top, order } = q.pop()!;
  console.log({ top, order });
  switch (top.type) {
    case 'between':
      const a = g.get(top.a)!;
      const b = g.get(top.b)!;
      console.log('between', { a, b });
      if (a.type == 'at' && b.type == 'at') {
        g.set(top.n, {
          n: top.n,
          type: 'at',
          x: Math.floor((a.x + b.x) / 2),
          y: Math.floor((a.y + b.y) / 2),
        });
      } else {
        if (a.type !== 'at') q.push({ n: a, order: order + 1 });
        if (b.type !== 'at') q.push({ n: b, order: order + 1 });
        q.push({ n: top, order: order + 1 });
      }
      break;
    case 'at':
      break;
    case 'from':
      const from = g.get(top.from)!;
      console.log({ from });
      if (from.type == 'at') {
        g.set(top.n, {
          n: top.n,
          type: 'at',
          x: top.x + from.x,
          y: top.y + from.y,
        });
      } else {
        q.push({ n: from, order: order + 1 });
        q.push({ n: top, order: order + 1 });
      }
      break;
  }
}
console.log({ g });
console.log(g.get('SHOVEL'));
