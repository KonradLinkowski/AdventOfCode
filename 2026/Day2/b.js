const data = require('../../loader');
const map = 'roygbv';
const instructions = [...data].map(i => map.indexOf(i)).toSorted((a, b) => a === 0 ? -1 : b === 0 ? 1 : b - a);
const result = instructions.reduce(({ pos, sum }, next) => {
  const diff = next - pos;
  return { pos: next, sum: sum + (diff > 0 ? next - pos : map.length + diff) };
}, { pos: 0, sum: 0 }).sum;

console.log(result)
