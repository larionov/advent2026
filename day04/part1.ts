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

const guess = (inp: string) => {
  const chars = new Set<string>(inp.split('').filter((c) => c !== '?'));
  if (chars.size == 0 || chars.size == 1) return 1;
  console.log({ chars });
  const q = new PriorityQueue<string>((a, b) => a.length - b.length);
  if (inp[0] === '?') {
    for (let c of chars) q.push(c);
  } else q.push(inp[0]);

  //  console.log({ q });
  while (q.size()) {
    const cur = q.pop()!;
    console.log({ cur });
    if (match(inp, cur)) return cur.length;
    if (inp[cur.length] === '?') {
      for (let c of chars) q.push(`${cur}${c}`);
    } else q.push(`${cur}${inp[cur.length]}`);
  }
  return 0;
};

console.log({ input });
let sum = 0;
for (let inp of input) {
  const g = guess(inp);
  console.log({ inp, g });
  sum += g;
}
console.log({ sum });
