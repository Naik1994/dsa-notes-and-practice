class Stack {
  constructor() {
    this.stack = [];
  }

  push(value) {
    this.stack.push(value);
  }

  pop() {
    if (!this.length) {
      this.stack.pop();
    }
  }

  peek() {
    return this.stack[this.stack.length - 1];
  }

  isEmpty() {
    return !(this.stack.length > 0);
  }
}

let myStack = new Stack();
console.log(myStack.isEmpty());
myStack.push("Google");
myStack.push("Udemy");
myStack.push("Discord");
console.log("peak -> ", myStack.peek());
myStack.pop();
console.log("peak -> ", myStack.peek());
