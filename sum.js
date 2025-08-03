// let num = 1;
// let sum = 0;
// while (num <= 10) {
//   console.log(num);
//   sum = sum + num;
//   console.log("Sum:", sum);
//   //   num = num + 1;  ---> one style
//   //   num += 1; ----> shorthand
//   num++;
// }

// Display sum of all the odd numbers from 91 to 129.
let num = 91;
let sum = 0;
while (num <= 129) {
  if (num % 2 !== 0) {
    // console.log(num);
    sum = sum + num;
  }
  num += 1;
}
console.log("Sum of all the odd numbers from 91 to 129", sum);
