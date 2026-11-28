// Given 2 arrays, create a function that let's a user know (true/ false) whether these two arrays contain any common items
// For example:
// const array1 = ['a', 'b', 'c', 'x'];
// const array2 = ['z', 'y', 'i'];
// should return false
// --------
// const array1 = ['a', 'b', 'c', 'x'];
// const array2 = ['z', 'y', 'x'];
// should return true

// is the input always arrays? does it have string, objects etc?
// can input be numeric or aplha or mix ?
// second ex, x present in both array hence should return true ?
// do we need to handle empty array ?
// easiest we can think of is nested array O(n^2)
// or can we iterate first and store in object then iterate second ? 2 inputs O(n) ?
// how large array is gone a get, if array not more than 5 items need not to worry about time or space complexity
// what is more important time or space ?
// can we assume always 2 params ?
// how to break code ? by passing only one param or any other way, have if condition checks to tackle it
// naming meaningful variables

// function findCommonItems(input1, input2) {
//   let result = false;

//   for (let index = 0; index < input1.length; index++) {
//     if (input2.includes(input1[index])) {
//       result = true;
//     }
//   }
//   return result;
// }

function findCommonItems(input1, input2) {
  let obj = {};

  for (let index = 0; index < input1.length; index++) {
    obj[input1[index]] = true;
  }

  console.log("obj -> ", obj);
  for (let index = 0; index < input2.length; index++) {
    if (obj[input2[index]]) {
      return true;
    }
  }
  return false;
}

console.log(
  "findCommonItems -> ",
  findCommonItems(["a", "b", "c", "x"], ["z", "y", "d"]),
);
