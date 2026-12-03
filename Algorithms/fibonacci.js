// Given a number N returns the index value of the fibonacci sequence, where the sequence is:
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 .....
// the pattern of the sequence is that each value is the sum of the 2 previous values, that means that for N=5 -> 2 + 3

function fibonacciIterative(n) {
  let arr = [0, 1];

  for (let index = 2; index < n + 1; index++) {
    arr.push(arr[index - 1] + arr[index - 2]);
  }
  return arr[n];
}

console.log(fibonacciIterative(45));

// below function with recursion has a time complexity of O(2^n) which is exponential time and Horrible
// above for loop has O(n)
function fibonacciRecursive(n) {
  if (n < 2) {
    return n;
  }

  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

console.log(fibonacciRecursive(45));
