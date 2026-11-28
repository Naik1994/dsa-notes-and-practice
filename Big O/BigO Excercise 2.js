// try calculating the Big O

function funChallenge(input) {
  let a = 50; // O(1) 1 operation
  let b = 10;
  let c = 50;

  for (let i = 0; i < input.length; i++) {
    let x = i + 1;
    let y = i + 2;
    let z = i + 3;
  }

  for (let j = 0; j < input.length; j++) {
    let p = j * 2;
    let q = j * 2;
  }
  let whoAmI = "I don't know";
}

// O(n) - We do have 2 loops however not nested and iterated on same input

// O(n^2) - log all pairs of Array
const boxes = [1, 2, 3, 4, 5];

function logAllPairs(input) {
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input.length; j++) {
      console.log(input[i], input[j]);
    }
  }
}

// function logAllPairs1(input) {
//   const obj = {};
//   for (let i = 0; i < input.length; i++) {
//     if (Object.keys(obj).length != input.length && !obj[i]) {
//       obj[i] = input[i];
//     }
//     // for (let j = 0; j < input.length; j++) {
//     console.log(input[i], obj[i]);
//     // }
//   }
// }

// logAllPairs(boxes);

function printAllNumbersThenAllPairSums(numbers) {
  numbers.map((num) => console.log(num));

  numbers.map((num1) => {
    numbers.map((num2) => console.log(num1 + num2));
  });
}

printAllNumbersThenAllPairSums(boxes);
