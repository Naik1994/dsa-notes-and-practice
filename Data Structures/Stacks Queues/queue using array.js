class Queue {
  constructor() {
    this.queue = [];
    this.length = 0;
  }

  enqueue(value) {
    this.queue.push(value);
  }

  dequeue() {
    this.queue.shift();
  }

  peek() {
    return this.queue;
  }

  isEmpty() {
    return !(this.length > 0);
  }
}

let myQueue = new Queue();
myQueue.enqueue("Google");
myQueue.enqueue("Udemy");
myQueue.enqueue("Discord");
console.log("peak -> ", myQueue.peak());
myQueue.dequeue();
console.log("peak -> ", myQueue.peak());
