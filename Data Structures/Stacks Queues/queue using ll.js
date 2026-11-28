class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
    this.length = 0;
  }

  enqueue(value) {
    let newNode = new Node(value);

    if (!this.length) {
      this.first = newNode;
    } else {
      let leaderNode = this.traverse(this.length);
      leaderNode.next = newNode;
    }
    this.last = newNode;
    this.length++;
  }

  traverse(index) {
    let node = this.first;
    while (node.next) {
      node = node.next;
    }
    return node;
  }

  dequeue() {
    this.first = this.first?.next ?? null;
    if (this.length === 1) {
      this.last = null;
    }
    this.length--;
  }

  peek() {
    return this.first;
  }

  isEmpty() {
    return !(this.length > 0);
  }
}

let myQueue = new Queue();
console.log("last -> ", myQueue.last);
myQueue.enqueue("Joy");
myQueue.enqueue("Matt");
myQueue.enqueue("Pavel");
myQueue.enqueue("Samir");
console.log("peak -> ", myQueue.peek());
myQueue.dequeue();
myQueue.dequeue();
myQueue.dequeue();
myQueue.dequeue();
console.log("first -> ", myQueue.first);
console.log("last -> ", myQueue.last);
