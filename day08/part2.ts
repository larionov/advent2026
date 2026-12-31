import { lines, readInput } from '../lib/util.ts';

const input = lines(readInput());
console.log({ input });
const [seed, startS, lenS] = input.map((v) => v.split(': ')[1]);
const start = parseInt(startS, 10) + 100000000000000;
const len = parseInt(lenS, 10);
console.log({ seed, start, len });

// 1 based
const getStep = (n) => Math.floor((Math.sqrt(8 * n + 1) - 1) / 2) + 1;
const getStepRange = (step: number, seed: string) => {
  const end = (step * (step + 1)) / 2 + seed.length;
  const start = ((step - 1) * step) / 2 + 1 + seed.length;
  return { start, end };
};
const getChar = (seed: string, at: number): string => {
  if (at < seed.length) return seed[at];

  const step = getStep(at - seed.length);
  const stepRange = getStepRange(step, seed); // console.log({ at, step });

  //const indexInStep = at + 1 - stepRange.start;
  const stepLength = stepRange.end - stepRange.start;
  const indexInStep = stepRange.end - at - 1;
  console.log({ stepLength, indexInStep });
  const prevIndex = step - 1 + indexInStep;
  const val = getChar(seed, prevIndex);
  console.log({ at, step, stepRange, prevIndex, val });
  return val;
  //return getChar();
};

const res = [];
for (let i = start; i < start + len; i++) {
  const c = getChar(seed, i - 1);
  res.push(c);
  console.log('-');
}
console.log(res.join(''));
// step: 1 2 3 4  5  6  7  8  10
// n :   1 3 6 10 15 21 28 36 46
// const getStep = (n)  => ?
/* 
[   ]|[][3][4 ][5  ][6   ][7    ][8     ][9      ][10      ][11      ]
abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc
                                                           ^  // 59 step 10
         ^ // 9 step 3
abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc
                                                            ^  // 60 step 11
          ^ // 10 step 3
abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc
                                                             ^  // 61 step 11
           ^ // 11 step 4
abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc
                                                              ^  // 62 step 11
            ^ // 12 step 4
*/
