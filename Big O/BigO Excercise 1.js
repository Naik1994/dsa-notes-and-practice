// try calculating the Big O

function funChallenge(input) {
  let a = 10; // O(1)
  a = 50 + 3; // O(1)

  for (let i = 0; i < input.length; i++) {
    // O(n)
    anotherFunction();
    let stranger = true;
    a++;
  }
  return a; // O(1)
}

// at last O of above function is O(n) O(1) is negligible

function printFirstItemThenFirstHalfThenSayHi100Times(items) {
  console.log(items[0]);

  let middleIndex = Math.floor(items.length / 2);
  let index = 0;
  while (index < middleIndex) {
    console.log(items[index]);
    index++;
  }

  for (let i = 0; i < 100; i++) {
    console.log("Hi!");
  }
}

printFirstItemThenFirstHalfThenSayHi100Times([
  "hello",
  "how",
  "do",
  "you",
  "do?",
  "Mr",
]);
