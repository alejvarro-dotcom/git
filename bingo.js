let bingo = [];
let num = 2;

for (let i = 0; i < 5; i++) {
  bingo[i] = [];
}

for (let c = 0; c < 5; c++) {
  for (let f = 0; f < 5; f++) {
    bingo[f][c] = num;
    num += 2;
  }
}

console.log("B | I | N | G | O |");
console.table(bingo);

// I
let I = [];
for (let j = 0; j < 5; j++) { I.push(bingo[0][j]); I.push(bingo[4][j]); }
for (let i = 1; i < 4; i++) I.push(bingo[i][2]);
console.log("BINGO I:", I);
console.table(bingo);

// 
let L = [];
for (let i = 0; i < 5; i++) L.push(bingo[i][0]);
for (let j = 1; j < 5; j++) L.push(bingo[4][j]);
console.log("BINGO L:", L);
console.table(L)
// J
let J = [];
for (let i = 0; i < 5; i++) J.push(bingo[i][4]);
for (let j = 0; j < 4; j++) J.push(bingo[4][j]);
console.log("BINGO J:", J);
console.table(J)

// X
let X = [];
for (let i = 0; i < 5; i++) { X.push(bingo[i][i]); X.push(bingo[i][4 - i]); }
console.log("BINGO X:", X);
console.table(X)
// B
let B = [];

for (let i = 0; i < 5; i++) {
  B.push(bingo[i][0]);
}

console.log("BINGO B:", B);
console.table(B)
// i
let i = [];

for (let j = 0; j < 5; j++) {
  i.push(bingo[j][1]);
}

console.log("BINGO i:", i);
console.table(i)
//N

let N = []
for (let j = 0; j < 5; j++){
N.push(bingo[j][2]);
}
console.log("BINGO N:", N);
console.table(N)




console.log(N)











