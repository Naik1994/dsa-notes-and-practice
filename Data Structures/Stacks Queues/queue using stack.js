class MyQueue {
  constructor() {
    this.s1 = [];
    this.s2 = [];
  }

  push(value) {
    if (this.s1.length) {
      while (this.s1.length) {
        this.s2.push(this.s1.pop());
      }
      this.s1.push(value);
      while (this.s2.length) {
        this.s1.push(this.s2.pop());
      }
    } else {
      this.s1.push(value);
    }
  }

  pop() {
    return this.s1.pop();
  }

  peek() {
    return this.s1[this.s1.length - 1];
  }

  empty() {
    return !this.s1.length;
  }
}

let myQueue = new MyQueue();
myQueue.push(1); // queue is: [1]
console.log(myQueue.s1);
myQueue.push(2); // queue is: [1, 2] (leftmost is front of the queue)
console.log(myQueue.s1);
myQueue.push(3);
console.log(myQueue.s1);
console.log(myQueue.peek()); // return 1
// console.log(myQueue.queue);
console.log(myQueue.pop()); // return 1, queue is [2]
console.log(myQueue.s1);
console.log(myQueue.empty()); // return false

var reverseString = function (s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    let temp = s[left];
    s[left] = s[right];
    s[right] = temp;
    left++;
    right--;
  }
  return s;
};

console.log(reverseString(["h", "e", "l", "l", "o"]));
