let m1 = [
  [1, 2],
  [3, 4],
];
let m2 = [
  [3, 2],
  [5, 6],
];

let result = [[], []];

for (let i = 0; i < m1.length; i++) {
  for (let j = 0; j < m1.length; j++) {
    result[i].push(m1[i][j] + m2[i][j]);
  }
}

console.log(result);
