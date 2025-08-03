// Odd numbers

// for (let i = 0; i < 20; i++) {
//   if (i % 2 === 1) {
//     console.log(i);
//   }
// }
// for (let i = 0; i < 20; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }
// for (let i = 1; i < 20; i += 2) {
//   console.log(i);
// }

// list of numbers between 1 to 30 divisible by 5
// for (let i = 1; i <= 30; i++) {
//   if (i % 5 === 0) {
//     console.log(i);
//   }
// }
// for (let i = 5; i <= 30; i += 5) {
//   console.log(i);
// }

// list of numbers between 1 to 30 divisible by 3 or 5

// for (let i = 7; i <= 30; i++) {
//   if (i % 3 === 0 || i % 5 === 0) {
//     console.log(i);
//   }
// }
// Sum of numbers between 1 to 20 divisible by 3
let sum = 0;
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) {
    console.log(i);
    sum = sum + i;
    console.log("Sum is:", sum);
  }
}
console.log("The sum is:", sum);
