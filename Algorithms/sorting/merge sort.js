const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

// function mergeSort(array) {
//   if (array.length === 1) {
//     return array;
//   }

//   // split array into right and left
//   let mid = Math.floor(array.length / 2);
//   let left = array.splice(0, mid);
//   let right = array;

//   return merge(mergeSort(left), mergeSort(right));
// }

// function merge(left, right) {
//   let result = [];
//   let leftIndex = 0;
//   let rightIndex = 0;

//   while (leftIndex < left.length && rightIndex < right.length) {
//     if (left[leftIndex] < right[rightIndex]) {
//       result.push(left[leftIndex]);
//       leftIndex++;
//     } else {
//       result.push(right[rightIndex]);
//       rightIndex++;
//     }
//   }

//   return result.concat(left.splice(leftIndex)).concat(right.splice(rightIndex));
// }

// function mergeSort(array) {
//   if (array.length <= 1) {
//     return array;
//   }

//   let mid = Math.floor(array.length / 2);
//   let left = array.slice(0, mid);
//   let right = array.slice(mid);

//   return merge(mergeSort(left), mergeSort(right));
// }

// function merge(left, right) {
//   let result = [];
//   let leftIndex = 0;
//   let rightIndex = 0;

//   while (leftIndex < left.length || rightIndex < right.length) {
//     if (left[leftIndex] <= right[rightIndex]) {
//       result.push(left[leftIndex++]);
//     } else if (left[leftIndex] >= right[rightIndex]) {
//       result.push(right[rightIndex++]);
//     } else if (leftIndex !== left.length) {
//       result.push(left[leftIndex++]);
//     } else if (rightIndex !== right.length) {
//       result.push(right[rightIndex++]);
//     }
//   }

//   return result;
// }

function mergeSort(array) {
  if (array.length <= 1) {
    return array;
  }

  let mid = Math.floor(array.length / 2);
  let left = [];
  let right = [];

  for (let index = 0; index < array.length; index++) {
    if (index < mid) {
      left[left.length] = array[index];
    } else {
      right[right.length] = array[index];
    }
  }

  return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {
  let result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length || rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      result[result.length] = left[leftIndex++];
    } else if (left[leftIndex] >= right[rightIndex]) {
      result[result.length] = right[rightIndex++];
    } else if (leftIndex !== left.length) {
      result[result.length] = left[leftIndex++];
    } else if (rightIndex !== right.length) {
      result[result.length] = right[rightIndex++];
    }
  }

  return result;
}

const answer = mergeSort(numbers);
console.log(answer);
