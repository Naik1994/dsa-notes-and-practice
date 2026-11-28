// Given an array [2, 5, 1, 2, 3, 5, 1, 2, 4]
// It should return 2, first matching char which is repeated

// Given an array = [2, 1, 1, 2, 3, 5, 1, 2, 4]
// It should return 1

// Given an array = [2, 3, 4, 5]
// It should return undefined

// can it be empty array ? do we always have single array as input ?
// can it all be numbers or digits ? +ve or -ve ?
// naive approach to solve this having nested loop however complexity will be O(n^2)

// below one time complexity is O(1) however space complexity will increase by O(n)
function firstMatchingChar(array) {
  let map = {};

  for (let index = 0; index < array.length; index++) {
    if (map[array[index]]) {
      return array[index];
    }
    map[array[index]] = 1;
  }
}

console.log(firstMatchingChar([2, 5, 5, 2, 3, 5, 1, 2, 4]));
console.log(firstMatchingChar([2, 1, 1, 2, 3, 5, 1, 2, 4]));
console.log(firstMatchingChar([2, 3, 4, 5]));
