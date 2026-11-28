// Create a function that reverses a string:
// 'Hi My name is Harish' should be:
// 'hsiraH si eman yM iH'

function reverse(str) {
  // checks
  if (!str || !str.length || typeof str !== "string") {
    return "hmm that is not good";
  }

  if (str.length < 2) {
    return str;
  }

  //   return str.split("").reverse().join("");

  //   let reverseStr = [""];
  //   let strIndex = 0;
  //   for (let index = str.length - 1; index >= 0; index--) {
  //     reverseStr[strIndex] = str[index];
  //     strIndex++;
  //   }
  //   return reverseStr.join("");

  //   native solution without inbuilt methods
  let reverseStr = "";
  for (let index = str.length - 1; index >= 0; index--) {
    reverseStr += str[index];
  }
  return reverseStr;
}

//   ES 6 syntax, [...str] spread operator
const reverse1 = (str) => [...str].reverse().join("");

console.log(reverse(1));
console.log(reverse("H"));
console.log(reverse("Hi My name is Harish"));
console.log(reverse1("Hi My name is Harish"));
