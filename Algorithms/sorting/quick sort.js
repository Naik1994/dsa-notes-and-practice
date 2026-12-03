// suppose input is [1, 2, 3, 4, 5] Each pivot is the largest remaining element, so partitioning produces one empty side
// and one smaller partition. There are 4 partition operations before reaching single-element partitions.
// [1, 2, 3, 4, 5], 0, 4
// [1, 2, 3, 4, 5], 1, 4
// [1, 2, 3, 4, 5], 2, 4
// [1, 2, 3, 4, 5], 3, 4

function quickSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    // Partition the array and get pivot position
    const pivotIndex = partition(array, low, high);

    // Sort elements before pivot
    quickSort(array, low, pivotIndex - 1);

    // Sort elements after pivot
    quickSort(array, pivotIndex + 1, high);
  }

  return array;
}

function partition(array, low, high) {
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (array[j] < array[high]) {
      i++;

      // Swap elements
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  // Place pivot in its correct position
  [array[i + 1], array[high]] = [array[high], array[i + 1]];

  return i + 1;
}

const numbers = [8, 3, 1, 7, 0, 10, 2];

console.log(quickSort(numbers));
