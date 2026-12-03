const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

// time complexity O(n^2) space complexity O(1)
function selectionSort(array) {
  for (let i = 0; i < array.length; i++) {
    let lowest = i;
    let temp = array[i];
    for (let j = i + 1; j < array.length; j++) {
      if (array[j] < array[lowest]) {
        lowest = j;
      }
    }

    [array[i], array[lowest]] = [array[lowest], temp];
  }
}

console.log(selectionSort(numbers));
