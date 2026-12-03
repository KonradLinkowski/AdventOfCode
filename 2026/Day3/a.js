const data = require('../../loader');
const map = data.split('\n').map(l => [...l]);
const w = map[0].length;
const h = map.length;

let count = 0;
for (let y = 0; y < h; y += 1) {
  for (let x = 0; x < w; x += 1) {
    const current = map[y][x];
    if (current === '#') {
      count += countSquares(x, y);
    }
  }
}

console.log(count);

function countSquares(sx, sy) {
  let count = 0;
  const len = Math.min(w - sx, h - sy);
  for (let i = 1; i < len; i += 1) {
    if (map[sy][sx + i] === '#' && map[sy + i][sx] === '#' && map[sy + i][sx + i] === '#') {
      count += 1;
    }
  }
  return count;
}
