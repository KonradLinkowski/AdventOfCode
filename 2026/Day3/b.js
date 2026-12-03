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
  const len = Math.max(w - sx, h - sy);
  for (let y = 0; y < len; y += 1) {
    for (let x = 1; x < len; x += 1) {
      if (x === 0 && y === 0) continue;
      const corners = [
        { x: sx + x, y: sy + y },
        { x: sx - y, y: sy + x },
        { x: sx + x - y, y: sy + y + x }
      ];
      if (corners.every(({ x, y }) => isInBounds(x, y) && map[y][x] === '#')) {
        count += 1;
      }
    }
  }
  return count;
}

function isInBounds(x, y) {
  return x >= 0 && x < w && y >= 0 && y < h
}
