const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

// time complexity O(n^2) space complexity O(1)
function bubbleSort(input) {
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input.length - 1; j++) {
      if (input[j] > input[j + 1]) {
        [input[j], input[j + 1]] = [input[j + 1], input[j]];
      }
    }
  }
  return input;
}

console.log(bubbleSort(numbers));
