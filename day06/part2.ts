import { lines, readInput } from '../lib/util.ts';
import { Queue } from '@datastructures-js/queue';

const input = lines(readInput());
//console.log({ input });
type N = { n: string; x?: number; y?: number; c: Set<string> };
type M = Map<string, N>;
const map: M = new Map();

const copy = (m: M) =>
  new Map([...m].map(([k, v]) => [k, { ...v, c: new Set(v.c) }]));

for (let l of input) {
  const [pair, ...more] = l.split(',');
  const [a, b] = pair.split('-');
  //console.log({ a, b, more });
  if (!map.has(a)) map.set(a, { n: a, c: new Set<string>() });
  if (!map.has(b)) map.set(b, { n: b, c: new Set<string>() });
  map.get(a)!.c.add(b);
  map.get(b)!.c.add(a);
  for (var v of more) {
    if (!map.has(v)) map.set(v, { n: v, c: new Set<string>() });

    map.get(a)!.c.add(v);
    map.get(v)!.c.add(a);
    //map[b].add(v);
  }
}
//console.log(map);
const getSide = (corner: N, direction: number, m: M): N[] => {
  let cur: N = corner;
  const side: N[] = [cur];
  cur = m.get([...cur.c][direction])!;
  side.push(cur);
  while (cur.c.size !== 2) {
    //console.log({ cur });
    //console.log(
    //'111',
    //[...cur.c]!.map((n) => m.get(n)),
    //);
    const next: N = [...cur.c]
      .map((n) => m.get(n)!)
      .find((n: N) => n.c.size < 4 && !side.find((v) => v.n === n.n))!;
    side.push(next);
    //console.log({ next });
    cur = next;
  }
  //console.log({ side });
  return side;
};
const removeSide = (side: N[], m: M) => {};

const getCorners = (m: M) => {
  return [...m].filter(([v, s]) => {
    //console.log({ s });
    return s.c.size == 2 || s.c.size == 1;
  });
};

for (let start = 0; start < 4; start++) {
  for (let direction = 0; direction < 2; direction++) {
    //let start = 2;
    //{
    //let direction = 0;
    //{
    let ring = 0;
    const curMap = copy(map);
    let corners = [...curMap].filter(([v, s]) => {
      //console.log({ s });
      return s.c.size == 2 || s.c.size == 1;
    });
    //console.log({ corners });
    corners[start][1].x = ring;
    corners[start][1].y = ring;
    const topSide = getSide(corners[start][1], direction, curMap);
    //const leftSide = getSide(corners[start][1], direction == 0 ? 1 : 0, curMap);
    //const bottomSide = getSide(
    //leftSide[leftSide.length - 1],
    //[...leftSide[leftSide.length - 1].c]
    //.map((v) => curMap.get(v)!)
    //.findIndex((v) => v.x === undefined),
    //curMap,
    //);
    //const rightSide = getSide(
    //topSide[topSide.length - 1],
    //[...topSide[topSide.length - 1].c]
    //.map((v) => curMap.get(v)!)
    //.findIndex((v) => v.x === undefined),
    //curMap,
    //);
    //const otherCorner = corners.find((c) => c[1].x === undefined)!;
    //otherCorner[1].x = topSide.length - 1 - ring;
    //otherCorner[1].y = leftSide.length - 1 - ring;

    for (let i in topSide) {
      const n = topSide[i];
      n.y = ring;
      n.x = topSide[0].x! + parseInt(i, 10);
    }
    //for (let i in leftSide) {
    //const n = leftSide[i];
    //n.x = ring;
    //n.y = leftSide[0].y! + parseInt(i, 10);
    //}
    //for (let i in bottomSide) {
    //const n = bottomSide[i];
    //n.y = leftSide.length - 1 - ring;
    //n.x = bottomSide[0].x! + parseInt(i, 10);
    //}
    //for (let i in rightSide) {
    //const n = rightSide[i];
    //n.x = topSide.length - 1 - ring;
    //n.y = rightSide[0].y! + parseInt(i, 10);
    //}
    //console.log({
    //topSide,
    ////bottomSide,
    ////leftSide,
    ////rightSide,
    //corners,
    ////otherCorner,
    //});
    const q = new Queue<N>();
    for (let n of topSide) {
      q.push(n);
    }
    while (q.size()) {
      const n = q.pop()!;
      const b = [...n.c]
        .map((v) => curMap.get(v)!)
        .find((v) => v.x === undefined)!;
      //console.log({ n, b });
      if (b) {
        b.x = n.x;
        b.y = n.y + 1;
        q.push(b);
      }
    }
    const off = (n: N, ox: number, oy: number) => {
      const nw: N = {
        x: n.x + ox,
        y: n.y + oy,
        n: n.n,
        c: n.c,
      };
      return nw;
    };
    //console.log(curMap);
    const offsetx = 47 - curMap.get('1').x;
    const offsety = 30 - curMap.get('1').y;
    console.log({ start, direction });
    console.log(off(curMap.get('1'), offsetx, offsety));
    console.log(off(curMap.get('2'), offsetx, offsety));
    console.log(off(curMap.get('3'), offsetx, offsety));
    console.log(off(curMap.get('2026'), offsetx, offsety));
  }
}
//while (map.size > 1) {
//removeCorners(map);
//console.log({ map });
//}
