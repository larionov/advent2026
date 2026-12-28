import { lines, readInput } from '../lib/util.ts';
import { BaseN } from 'js-combinatorics';
const input = lines(readInput())[0].split(' ');
console.log({ input });
const C3 = new BaseN(input, 3);
const C2 = new BaseN(input, 2);
const C1 = new BaseN(input, 1);
type Op = {
  n: string;
  re: RegExp;
  eval: (s: State, ...args: number[]) => State;
};
type State = {
  val: string;
};
const ops: Op[] = [
  {
    n: '[A]',
    re: /\[(\d+)\]/,
    eval: (s: State, ...args: number[]) => {
      let val: string = s.val;
      if (s.val === '0') val = `${args[0]}`;
      else val = `${s.val}${args[0]}`;
      return { val };
    },
  },
  {
    n: '[*A]',
    re: /\[\*(\d+)\]/,
    eval: (s: State, ...args: number[]) => {
      let val: string = s.val;
      val = `${parseInt(s.val, 10) * args[0]}`;
      return { val };
    },
  },
  {
    n: '[/A]',
    re: /\[\/(\d+)\]/,
    eval: (s: State, ...args: number[]) => {
      let val: string = s.val;
      val = `${Math.floor(parseInt(s.val, 10) / args[0])}`;
      return { val };
    },
  },
  {
    n: '[A->B]',
    re: /\[(\d+)->(\d+)\]/,
    eval: (s: State, ...args: number[]) => {
      let val: string = s.val;
      val = val.replaceAll(`${args[0]}`, `${args[1]}`);
      return { val };
    },
  },
  {
    n: '[oct]',
    re: /\[oct\]/,
    eval: (s: State) => {
      let val: string = s.val;
      val = parseInt(val, 10).toString(8);
      return { val };
    },
  },
  {
    n: '[bksp]',
    re: /\[bksp\]/,
    eval: (s: State) => {
      let val: string = s.val;
      val = val.substring(0, val.length - 1);
      //console.log({ val });
      if (val.length == 0) val = '0';
      return { val };
    },
  },
];

const run = (s: State, prg: string[]) => {
  for (let p of prg) {
    for (let op of ops) {
      const m = p.match(op.re);
      if (m) {
        s.val = op.eval(s, ...m.slice(1).map((v) => parseInt(v, 10))).val;
        console.log({ m, p, op, s });
      }
    }
  }
};
//process.exit(0);
console.log([...C3, ...C2, ...C1]);

const res = new Set<number>();
let sum = 0;
for (let p of [...C3, ...C2, ...C1]) {
  const s: State = { val: '0' };
  //console.log({ p });
  run(s, p);
  res.add(parseInt(s.val, 10));
  //break;
}
console.log([...res].sort((a, b) => a - b));
for (let r of res) {
  sum += r;
}
console.log({ sum });
const s1 = { val: '0' };
//run(s1, ['[9]', '[oct]', '[bksp]']);
//run(s1, ['[9]', '[*9]', '[1->9]']);
//console.log(s1);
