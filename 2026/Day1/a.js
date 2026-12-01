const data = require('../../loader');
const lines = data.split('\n').map(Number);
const count = lines.reduce((count, current) => {
  if (!count[current]) {
    count[current] = 1;
  } else {
    count[current] += 1;
  }
  return count;
}, {});

const best = Object.entries(count).toSorted((a, b) => b[1] - a[1]).slice(0, 3);

const result = best.map(a => a[0]).reduce((mul, c) => mul * c);

console.log(result)
