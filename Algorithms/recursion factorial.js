// write two functions that finds the factorial of any number. One should use recursive, the other should just use a for loop
// The factorial of a non-negative integer \(n\), written as \(n!\), is the product of all positive integers from \(1\) up to \(n\).
// By definition, \(0! = 1\)
// For n >= 1: n! = n * (n - 1) * (n - 2) * ... * 3 * 2 * 1
// 1! = 1
// 3! = 3 * 2 * 1 = 6
// 4! = 4 * 3 * 2 * 1 = 24
// 5! = 5 * 4 * 3 * 2 * 1 = 120

function findFactorialRecursive(number) {
  if (number < 2) {
    return 1;
  }

  return number * findFactorialRecursive(number - 1);
}

console.log(findFactorialRecursive(5));

function findFactorialIterative(number) {
  let answer = 1;
  for (let index = number; index > 1; index--) {
    answer = answer * index;
  }
  return answer;
}

console.log(findFactorialIterative(2));
