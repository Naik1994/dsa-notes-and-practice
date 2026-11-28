// give collection of numbers, find a matching pair equal to sum
// [1, 2, 3, 9] sum = 8
// [1, 2, 4, 4] sum = 8
// how  are these numbers given ? in memory, an array and in ascending order
// how about these numbers, are they integers, floating point ? always integers
// +ve or -ve ? -ve can appear

// stright forward brute force solution is have two loops to iterate and find sum
function findSumPair(input, sum) {
  for (let index = 0; index < input.length - 1; index++) {
    for (let j = 1; j < input.length; j++) {
      if (sum - input[index] === input[j]) {
        return true;
      }
    }
  }
  return false;
}

console.log(findSumPair([1, 2, 4, 4], 8));

function findSumPair1(input, sum) {
  let obj = {};
  for (let index = 0; index < input.length; index++) {
    if (sum - obj[input[index]] === input[index + 1]) {
      return true;
    }

    obj[input[index]] = true;
  }
  return false;
}

console.log("pair 1 -> ", findSumPair([1, 2, 4, 4], 8));
