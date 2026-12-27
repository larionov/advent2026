import { lines, readInput } from '../lib/util.ts';

import { pipe, sortBy, countBy, take, reverse, pick } from "es-toolkit/fp";
import { map, reduce } from 'es-toolkit/fp/iterator';
const index = 'roygbv'
//const input = 'roygbv';//lines(readInput());
//const input = 'obbvb';//lines(readInput());
//const input = 'vbgyor';
//const input = 'vvvvvv';
//const input = lines(readInput());
//const input = 'vvvvvv';//lines(readInput());
const input = lines(readInput())[0];
//const input = 'roygbvroygbvroygbv';

const indexs = index.split('');
const mp = {};
for (let i in indexs) {
    mp[indexs[i]] = parseInt(i, 10);
}

const mpd = (ind) => ind.split('').map((k,v) => mp[k]);
const mpi = mpd(index);
//13615
console.log('input', mpd(input)); 
console.log({ mpi });
let sum = 0;
let pos = 0;
const pi = mpd(input);
pi.sort((a,b) => {if (a==0) a= 6; if (b==0) b = 6; return b - a;})
console.log({pi});
for (const i of pi.keys()) {
    const c = pi[i];
    let dist = c - pos;
    if (dist <= 0) dist += index.length;
    pos = (pos + dist) % index.length;

    sum += dist;
    console.log({i, c, dist, sum});

}
