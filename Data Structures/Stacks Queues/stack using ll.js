class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  constructor() {
    this.top = null;
    this.bottom = null;
    this.length = 0;
  }

  push(value) {
    const newNode = new Node(value);

    if (!this.length) {
      this.top = newNode;
      this.bottom = newNode;
    } else {
      newNode.next = this.top;
      this.top = newNode;
    }
    this.length++;
  }

  pop() {
    this.top = this.top?.next ?? null;
    if (this.length === 1) {
      this.bottom = null;
    }
    this.length--;
  }

  peek() {
    return this.top;
  }

  isEmpty() {
    return !(this.length > 0);
  }
}

const myStack = new Stack();
myStack.push("Google");
myStack.push("Udemy");
myStack.push("Discord");
console.log(myStack.isEmpty());
console.log(myStack);
console.log("peak -> ", myStack.peek());
myStack.pop();
myStack.pop();
myStack.pop();
console.log(myStack.isEmpty());
console.log(myStack);
