// mergeSortedArrays([0, 3, 4, 31], [4, 6, 30])
// [0, 3, 4, 4, 6, 30, 31]

function mergeSortedArrays(arr1, arr2) {
  // checks
  if (!arr1.length) {
    // since input is sorted just return as is
    return arr2;
  }

  if (!arr2.length) {
    // since input is sorted just return as is
    return arr1;
  }

  //   return [...arr1, ...arr2].sort((a, b) => a - b);

  for (let index = 0; index < arr2.length; index++) {
    arr1.push(arr2[index]);
  }

  for (let index = 0; index < arr1.length; index++) {
    if (arr1[index] > arr1[index + 1]) {
      const temp = arr1[index];
      arr1[index] = arr1[index + 1];
      arr1[index + 1] = temp;
    }
  }
  return arr1;
}

console.log(mergeSortedArrays([0, 3, 4, 31], []));
console.log(mergeSortedArrays([], [4, 6, 30]));
console.log(mergeSortedArrays([], []));
console.log(mergeSortedArrays([0, 3, 4, 31], [4, 6, 30]));
