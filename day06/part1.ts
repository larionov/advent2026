import { lines, readInput } from '../lib/util.ts';

const input = lines(readInput());
console.log({ input });
type M = Map<string, Set<string>>;
const map: M = new Map();

for (let l of input) {
  const [pair, ...more] = l.split(',');
  const [a, b] = pair.split('-');
  console.log({ a, b, more });
  if (!map.has(a)) map.set(a, new Set<string>());
  if (!map.has(b)) map.set(b, new Set<string>());
  map.get(a)!.add(b);
  map.get(b)!.add(a);
  for (var v of more) {
    if (!map.has(v)) map.set(v, new Set<string>());

    map.get(a)!.add(v);
    map.get(v)!.add(a);
    //map[b].add(v);
  }
}

const removeCorners = (m: M) => {
  let corners = [...m].filter(([v, s]) => {
    //console.log({ s });
    return s.size == 2 || s.size == 1;
  });
  console.log({ corners });
  for (let [v] of corners) {
    for (let [n, s] of m) {
      s.delete(v);
    }
    m.delete(v);
  }
};

while (map.size > 1) {
  removeCorners(map);
  console.log({ map });
}
