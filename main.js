/*** Convert the string "123" to a number and add 7. ***/

// let num = "123";
// num = Number(num);
// num += 7;
// console.log({num});

/********************** End **************************** */

/*** Check if the given variable is falsy and return "Invalid" if it is. ***/

/* first way */
// let num = 1;
// if (Boolean(num) == false) {
//   console.log("invalid");
// }

/* second way */
// function checkFalsy(num) {
//     if (Boolean(num) == false) {
//       console.log("invalid");
//     }
// }
// checkFalsy(0);

/* third way */
// let num = 0;
// Boolean(num) == false && console.log("invalid");

/********************** End **************************** */

/*** Use for loop to print all numbers between 1 and 10, skipping even numbers using continue ***/

// let result = [];
// for (let num = 1; num <= 10; num++) {
//   if (num % 2 == 0) {
//     continue;
//   }
//   result.push(num);
//   console.log(num);
// }
// console.log({result});

/********************** End **************************** */

/*** Create an array of numbers and return only the even numbers using filter method. ***/

// let nums = [1, 2, 3, 4, 5];
// let result = nums.filter((num) => {
//     if (num % 2 == 0) {
//         return num;
//     }
// });
// console.log({result});

/********************** End **************************** */

/*** Use the spread operator to merge two arrays, then return the merged array. ***/

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const result = [...arr1, ...arr2];
// console.log({result});

/********************** End **************************** */

/*** Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). ***/
// let num = 5;
// switch (num) {
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;
//   case 3:
//     console.log("Tuesday");
//     break;
//   case 4:
//     console.log("Wednesday");
//     break;
//   case 5:
//     console.log("Thursday");
//     break;
//   case 6:
//     console.log("Friday");
//     break;
//   case 7:
//     console.log("Saturday");
//     break;

//   default:
//     break;
// }

/********************** End **************************** */

/*** Create an array of strings and return their lengths using map method ***/

// const letterArr = ["a", "ab", "abc"];
// const result = letterArr.map((element) => {
//     return element.length
// });
// console.log(result);

/********************** End **************************** */

/*** Write a function that checks if a number is divisible by 3 and 5. ***/

// function checkDivisible(num) {
//   if (num % 3 == 0 && num % 5 == 0) {
//     console.log("Divisible by both");
//   }
// }
// checkDivisible(15);

/********************** End **************************** */

/*** Write a function using arrow syntax to return the square of a number ***/

// const numSquare = (num) => {
//     return num ** 2;
// }
// console.log(numSquare(5));

/********************** End **************************** */

/*** Write a function that destructures an object to extract values and returns a formatted string. ***/

/* first way */
// function destructObj(obj) {
//   const { name, age } = obj;
//   return `${name} is ${age} years old`;
// }

/* second way */
// function destructObj({ name, age }) {
//   return `${name} is ${age} years old`;
// }

// const person = { name: "John", age: 25 };
// console.log(destructObj(person));

/********************** End **************************** */

/*** Write a function that accepts multiple parameters (two or more) and returns their sum. ***/

// function getSum(...nums) {
//   return nums.reduce((total, num) => {
//     return num + total;
//   });
// }
// console.log(getSum(1, 2, 3, 4, 5));

/********************** End **************************** */

/*** Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. ***/

// function sedMessage() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// sedMessage().then((resolve) => {
//   console.log(resolve);
// });

/********************** End **************************** */

/*** Write a function to find the largest number in an array. ***/

// const numsArr = [1, 3, 7, 2, 4];
// function getMax(arr) {
//   let max = arr[0];
//   for (let index = 1; index < arr.length; index++) {
//     if (max < arr[index]) {
//       max = arr[index];
//     }
//   }
//   return max;
// }
// console.log(getMax(numsArr));

/********************** End **************************** */

/*** Write a function that takes an object and returns an array containing only its keys. ***/

// const person = { name: "John", age: 25 };
// function getMax(obj) {
//   return Object.keys(obj);
// }
// console.log(getMax(person));

/********************** End **************************** */

/*** Write a function that splits a string into an array of words based on spaces. ***/

// function splitStrings(phrase) {
//   return phrase.split(" ");
// }
// console.log(splitStrings("The quick brown fox"));

/********************** End **************************** */


