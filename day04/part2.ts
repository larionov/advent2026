import { lines, readInput } from '../lib/util.ts';
import { PriorityQueue } from '@datastructures-js/priority-queue';
const input = lines(readInput());

const match = (inp: string, g: string) => {
  for (let i = 0; i < inp.length; i++) {
    if (inp[i] === '?' || inp[i] === g[i % g.length]) continue;
    return false;
  }
  return true;
};
//guess: rrovbrgo        rrovbrgo        rrovbrgo
//full:  rrovbrgogryybvro
//inp:   rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
const minPeriodicMatch = (
  inp: string,
  g: string,
): { s: string; l: number } | null => {
  const res = [];
  for (let period = g.length; period < inp.length; period++) {
    let fail = false;
    for (let count = 0; count < Math.ceil(inp.length / period); count++) {
      for (let i = 0; i < g.length && period * count + i < inp.length; i++) {
        if (inp[period * count + i] === '?' || inp[period * count + i] == g[i])
          continue;
        fail = true;
        break;
      }
    }
    if (!fail) {
      return { s: g, l: period };
      console.log({ period, fail });
      console.log(inp);
      console.log(g.padEnd(period, '.').repeat(Math.ceil(inp.length / period)));
      res.push([g, period]);
    }
  }
  return null;
};
console.log(
  minPeriodicMatch(
    'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r',
    'rrovbrgo',
  ),
);
console.log(
  minPeriodicMatch(
    'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r',
    'r',
  ),
);
//process.exit(0);

const guess = (inp: string) => {
  const chars = new Set<string>(inp.split('').filter((c) => c !== '?'));
  if (chars.size == 0 || chars.size == 1) return 1;
  console.log({ chars });
  const q = new PriorityQueue<{ s: string; l: number }>((a, b) => a.l - b.l);
  if (inp[0] === '?') {
    for (let c of chars) {
      const pmatch = minPeriodicMatch(inp, c);
      if (pmatch !== null) q.push(pmatch);
    }
  } else {
    const pmatch = minPeriodicMatch(inp, inp[0]);
    if (pmatch !== null) q.push(pmatch);
  }

  //  console.log({ q });
  while (q.size()) {
    const cur = q.pop()!;
    console.log({ cur });
    const { s, l } = cur;
    if (match(inp, s)) return s.length;

    if (inp[s.length] === '?') {
      for (let c of chars) {
        const pmatch = minPeriodicMatch(inp, `${s}${c}`);
        if (pmatch !== null) q.push(pmatch);
      }
    } else {
      const pmatch = minPeriodicMatch(inp, `${s}${inp[s.length]}`);
      if (pmatch !== null) q.push(pmatch);
    }

    //if (inp[cur.length] === '?') {
    //for (let c of chars) q.push(`${cur}${c}`);
    //} else q.push(`${cur}${inp[cur.length]}`);
  }
  return 0;
};
//rrovbrgogryybvrorrovbrgogryybvrorrovbrgogryybvrorrovbrgogryybvrorrovbrgogryybvro
//rrovbrgo        rrovbrgo        rrovbrgo
//rrorogggggoygg
//rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
console.log({ input });
let sum = 0;
//for (let inp of input) {
const g = guess(input.join(''));
//}
console.log({ g });
