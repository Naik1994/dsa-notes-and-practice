const strings = ["a", "b", "c", "d"];

// lookup/ access
console.log(strings[2]); // O(1) becuase memory controller knows address, retrieval is fast

// push
strings.push("e"); // O(1)

// pop
strings.pop(); // O(1)

// unshift
strings.unshift("x"); // O(n)
// because we are pushing item in front of existing items, we re shuffle every item hence O(n)

// splice
strings.splice(2, 0, "alien"); // O(n)
// splice another way to add item on specified indices place 2, second param can remove item if more than 1 in this case we are not
// removing and adding new item which again makes item to re-shuffle hence O(n/2) dropping constant becomes O(n)

console.log(strings);

// How to build one
// const a = []; normally we just do this to create Array

class MyArray {
  constructor() {
    this.data = {};
    this.length = 0;
  }

  get(index) {
    return this.data[index];
  }

  push(item) {
    this.data[this.length] = item;
    this.length++;
    return this.length;
  }

  pop() {
    let lastItem = this.data[this.length - 1];
    delete this.data[this.length - 1];
    this.length--;
    return lastItem;
  }

  delete(index) {
    const item = this.data[index];
    this.shiftItems(index);
  }

  shiftItems(idx) {
    for (let index = idx; index < this.length - 1; index++) {
      this.data[index] = this.data[index + 1];
    }
    delete this.data[this.length - 1];
    this.length--;
  }
}

let newArray = new MyArray();
newArray.push("Hello");
newArray.push("there!");
console.log(newArray);
console.log(newArray.get(0));
console.log(newArray.pop());
console.log(newArray);
newArray.push("How are you?");
newArray.push("Is everything fine?");
newArray.push("All good");
console.log(newArray);
newArray.delete(1);
console.log(newArray);
newArray.delete(1);
console.log(newArray);
