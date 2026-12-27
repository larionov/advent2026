import { lines, readInput } from '../lib/util.ts';

import { pipe, sortBy, countBy, take, reverse, pick } from "es-toolkit/fp";
import { map, reduce } from 'es-toolkit/fp/iterator';
const input = lines(readInput());
console.log({ input });
//const res = sortBy(countBy(input.map(v => parseInt(v, 10)), item => item), ([v, freq]) => freq);


const tap = <T>(fn: (value: T) => void) => (value: T): T => {
  fn(value);
  return value;
};

const res = pipe(
    input,
    countBy(v => parseInt(v, 10), item => item),
    tap((v) => console.log('Initial:', v)),
    Object.entries,
    sortBy([item => item[1]]),
//    reverse(),
    take(3),
    tap((v) => console.log('Initial:', v)),
    map(v => parseInt(v[0], 10)),
    reduce((acc, x) => acc * x, 1)
    
);
console.log({res});
