// for (let i = 0; i < 150; i++) {
//   console.log(i);
//   if (i >= 5) {
//     break;
//   }
// }

// let n = 54;
// while (n > 25) {
//   if (n < 50) {
//     break;
//   }
//   console.log(n);
//   n--;
// }

// Write a loop 1 to 200. Use break to exit the loop once you find 100.
// for (let n = 1; n < 200; n++) {
//   console.log(n);
//   if (n >= 100) {
//     break;
//   }
// }

// Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
// let num = 1;
// let sum = 0;
// while (num <= 100) {
//   sum += num;
//   if (sum >= 100) {
//     break;
//   }
//   num++;
// }
// console.log(sum);
// console.log(num);

// Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)

// let i = 3;
// while (i <= 100) {
//   if (Math.sqrt(i) % 1 === 0) {
//     console.log("Found first square number:", i);
//     break;
//   }
//   i++;
// }

//  For 2nd square number

// let num = 1;
// let squareCount = 0;
// while (num <= 100) {
//   if (Math.sqrt(num) % 1 === 0) {
//     squareCount++;
//     if (squareCount === 2) {
//       console.log(" 2nd square number found:", num);
//       break;
//     }
//   }
//   num++;
// }

// For 2nd and 3rd square number
let num = 1;
let squareCount = 0;

while (num <= 100) {
  if (Math.sqrt(num) % 1 === 0) {
    squareCount++;

    if (squareCount === 2) {
      console.log("Second square number found:", num);
    }

    if (squareCount === 3) {
      console.log("Third square number found:", num);
      break; // now stop after 3rd square
    }
  }

  num++;
}
