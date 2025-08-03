//   num = num + 1;  ---> one style
//   num += 1; ----> shorthand
//   num++; ------------------> shorthand

// let num = 1;
// while (num <= 10) {
//   console.log(num);
//   //   num = num + 1;  ---> one style
//   //   num += 1; ----> shorthand
//   num++;
// }

// "I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.
// let num = 1;
// while (num <= 60) {
//   console.log(
//     "I will invest at least 6 hrs every single day for next 60 days!",
//     num
//   );
//   num++;
// }

// Find all the odd numbers from 61 to 100.
let num = 61;
while (num <= 100) {
  console.log(num);
  if (num % 2 !== 0) {
    console.log("odd Number:", num);
  }
  num++;
}

// Find all the even numbers from 78 to 98.
let num = 78;
while (num <= 98) {
  console.log(num);
  if (num % 2 === 0) {
    console.log("Even Number", num);
  }
  //   num = num + 1;  ---> one style
  //   num += 1; ----> shorthand
  //   num++; ------------------> shorthand
  num += 1;
}
