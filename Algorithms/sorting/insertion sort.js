const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

function insertionSort(array) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] < array[0]) {
      // 5 < 1, i = 5
      array.unshift(array.splice(i, 1)[0]);
    } else {
      //[ 1,  2,  6,  44, 99, 5, 63, 87, 283,  4, 0]
      for (let j = 1; j < i; j++) {
        // j = 2
        if (array[i] > array[j - 1] && array[i] < array[j]) {
          // 5 > 2, 5 < 6
          array.splice(j, 0, array.splice(i, 1)[0]);
          // at index 2 no item deleted instead 5 will be deleted from index 5 and added at 2
        }
      }
    }
    console.log(array);
  }
  return array;
}

console.log(insertionSort(numbers));
