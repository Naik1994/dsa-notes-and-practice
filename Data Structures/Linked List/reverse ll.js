// [1, 10, 16, 88]

class LinkedList {
  constructor(value) {
    this.head = {
      value,
      next: null,
    };
    this.tail = this.head;
    this.length = 1;
  }

  append(value) {
    let newNode = {
      value,
      next: null,
    };
    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;
  }

  prepend(value) {
    let newNode = {
      value,
      next: this.head,
    };
    this.head = newNode;
    this.length++;
  }

  printList() {
    let items = [];
    let node = this.head;
    while (node) {
      items.push(node.value);
      node = node.next;
    }
    return items;
  }

  insert(index, value) {
    if (index >= this.length) {
      return this.append(value);
    }

    let newNode = {
      value,
      next: null,
    };

    // traverse to index - 1 because we need the previous node to establish the new connections
    let leaderNode = this.traverseToIndex(index - 1);

    console.log("this.head -> ", JSON.stringify(this.head));
    newNode.next = leaderNode.next;
    leaderNode.next = newNode;
    // The first item is preserved because JavaScript objects are reference-based, and we modified this.head when we assigned
    // node.next with new node
    console.log("this.head -> ", JSON.stringify(this.head));
    this.length++;
  }

  remove(index) {
    console.log(index);
    let leaderNode = this.traverseToIndex(index - 1);

    if (index + 1 === this.length) {
      this.tail = leaderNode;
      leaderNode.next = null;
    } else {
      // because the way JS garbage collecter work, memory allocated for old node will be auto cleaned up
      leaderNode.next = leaderNode.next?.next ?? null;
    }
    this.length--;
  }

  traverseToIndex(index) {
    let remNode = this.head;
    console.log("remNode -> ", remNode);
    let nodeIndex = 0;
    while (remNode && index !== nodeIndex) {
      remNode = remNode.next;
      nodeIndex++;
    }
    return remNode;
  }

  reverse() {
    if (!this.head.next) {
      return this.head;
    }

    let first = this.head;
    this.tail = this.head;
    let second = first.next;
    while (second) {
      const temp = second.next;
      second.next = first;
      first = second;
      second = temp;
    }
    this.head.next = null;
    this.head = first;
    return this;
  }
}

let myLinkedList = new LinkedList(10);
console.log("myLinkedList -> ", myLinkedList);
myLinkedList.append(16);
myLinkedList.append(88);
myLinkedList.prepend(1);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
console.log("items -> ", myLinkedList.printList());
myLinkedList.remove(3);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
console.log("reverse -> ", myLinkedList.reverse());
console.log("items -> ", myLinkedList.printList());
