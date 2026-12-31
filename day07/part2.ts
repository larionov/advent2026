import { lines, readInput } from '../lib/util.ts';
import { Queue } from '@datastructures-js/queue';

const input = lines(readInput());
console.log({ input });

type N =
  | { type: 'at'; id: number; n: string; x: number; y: number }
  | {
      type: 'from';
      id: number;
      n: string;
      from: string;
      x: number;
      y: number;
    }
  | { type: 'between'; id: number; n: string; a: string; b: string };

let l: N[] = [];
//const g: Map<string, N[]> = new Map();
const refs = new Map<string, number>();
const add = (k: string, v: N, g: Map<string, N[]>) => {
  if (!g.has(k)) g.set(k, []);
  g.get(k)!.push(v);
};
const cntRef = (k: string, g: Map<string, number>) => {
  if (!g.has(k)) g.set(k, 0);
  g.set(k, g.get(k)! + 1);
};

let id = 0;
for (let p of input) {
  let m: RegExpMatchArray | null;
  let n: N;
  if ((m = p.match(/(\w+) is at (\d+),(\d+)/))) {
    n = {
      type: 'at',
      id,
      n: m[1],
      x: parseInt(m[2], 10),
      y: parseInt(m[3], 10),
    };
    cntRef(n.n, refs);
  } else if ((m = p.match(/(\w+) is ([-+]\d+),([-+]\d+) from (\w+)/))) {
    n = {
      type: 'from',
      id,
      n: m[1],
      x: parseInt(m[2], 10),
      y: parseInt(m[3], 10),
      from: m[4],
    };
    cntRef(n.n, refs);
    cntRef(n.from, refs);
  } else if ((m = p.match(/(\w+) is between (\w+) and (\w+)/))) {
    n = { type: 'between', id, n: m[1], a: m[2], b: m[3] };
    cntRef(n.n, refs);
    cntRef(n.a, refs);
    cntRef(n.b, refs);
  } else {
    console.error("can't parse", p);
    break;
  }
  id++;
  l.push(n);
  //add(n.n, n, g);
}
function mcnt<K>(m: Map<K, number>, k: K) {
  if (!m.has(k)) m.set(k, 0);
  m.set(k, m.get(k)! + 1);
}
console.log(l);
//console.log(g);
console.log({ refs });
const target = 'X';
let countRemoved;
do {
  countRemoved = 0;
  let allRefs = l.reduce((acc, item) => {
    mcnt(acc, item.n);

    if (item.type == 'from') mcnt(acc, item.from);
    if (item.type == 'between') {
      mcnt(acc, item.a);
      mcnt(acc, item.b);
    }
    return acc;
  }, new Map<string, number>());
  let foundNotUsed = new Set(
    [...allRefs]
      .filter(([name, count]) => count === 1)
      .flatMap(([name]) =>
        l.filter((v) => {
          if (v.n === target) return false;
          if (v.type === 'at') return v.n === name;
          if (v.type === 'from') return v.n === name || v.from === name;
          if (v.type === 'between')
            return v.n === name || v.a === name || v.b === name;
          return false;
        }),
      )
      .map((v) => v.id),
  );

  l = l.filter((item) => !foundNotUsed.has(item.id));

  // merge
  let replacement: N[] = [];

  allRefs = l.reduce((acc, item) => {
    mcnt(acc, item.n);

    if (item.type == 'from') mcnt(acc, item.from);
    if (item.type == 'between') {
      mcnt(acc, item.a);
      mcnt(acc, item.b);
    }
    return acc;
  }, new Map<string, number>());
  console.log({ allRefs });
  const merged = new Set();
  for (let [n] of allRefs) {
    const froms = l.filter((v) => v.from === n);
    if (froms.length > 1) {
      console.log({ froms });
      merged.add(froms[0].id);
      merged.add(froms[1].id);
      countRemoved++;
      replacement.push({
        id: id++,
        n: froms[0].n,
        type: 'from',
        from: froms[1].n,
        x: froms[0].x - froms[1].x,
        y: froms[0].y - froms[1].y,
      });
    }
  }
  l = l.filter((item) => !merged.has(item.id));
  l = [...l, ...replacement];
  console.log({ merged, replacement });

  countRemoved += foundNotUsed.size;
  console.log({ countRemoved, l }, l.length);
  //if (replacement.length > 0) process.exit(0);
} while (countRemoved > 0);
console.log({ countRemoved, l }, l.length);

const nameMap = new Map<string, N[]>();

const initA = <T, K>(m: Map<T, K[]>, k: T) => {
  if (!m.has(k)) m.set(k, []);
};

for (let v of l) {
  initA(nameMap, v.n);
  nameMap.get(v.n)!.push(v);

  if (v.type === 'from') {
    initA(nameMap, v.from);
    nameMap.get(v.from)!.push(v);
  }
  if (v.type === 'between') {
    initA(nameMap, v.a);
    nameMap.get(v.a)!.push(v);
    initA(nameMap, v.b);
    nameMap.get(v.b)!.push(v);
  }
}
console.log({ nameMap }, nameMap.get('X'));
type S = { [key: string]: string };
type P = [number, number];
const q = new Queue<[S, P]>();
const X = nameMap.get('X')![0];
const V = new Set<number>();
q.push([
  {
    X: 2,
    [X.a]: -1,
    [X.b]: -1,
  },
  [0, 0],
]);
V.add(X.id);
let cnt = 0;
while (q.size()) {
  const [eq, p] = q.pop()!;
  for (let [n, k] of Object.entries(eq)) {
    //console.log({ k, n });
    const mentions = nameMap.get(n)!.filter((j) => !V.has(j.id));
    if (mentions.length) {
      const next = mentions[0];
      V.add(next.id);
      let add = [],
        addp = [],
        newk = 1;

      console.log({ eq, k, n, next, p });
      if (next.type === 'between') {
        if (next.n === n) newk = (-1 / 2) * k;
        else newk = k;

        add = {
          [next.n]: 2 * newk,
          [next.a]: -1 * newk,
          [next.b]: -1 * newk,
        };
        addp = [0, 0];
      } else if (next.type === 'from') {
        if (next.n === n) newk = -k;
        else newk = k;

        add = {
          [next.n]: 1 * newk,
          [next.from]: -1 * newk,
        };
        addp = [next.x * newk, next.y * newk];
      } else if (next.type === 'at') {
        newk = -k;
        add = { [next.n]: 1 * newk };
        addp = [next.x * newk, next.y * newk];
      }

      for (const [en, ek] of Object.entries(add)) {
        eq[en] = (eq[en] ?? 0) + ek;
        if (eq[en] == 0) delete eq[en];
      }
      p[0] = p[0] + addp[0];
      p[1] = p[1] + addp[1];
      console.log('neweq', { newk, add, addp });

      q.push([eq, p]);
      console.log('----');
      break;
    }
  }

  //if (cur.type === 'at') {
  //}
  //if (cur.type === 'from') {
  //}
  //if (cur.type === 'between') {
  //}

  console.log({ eq, p });
}
