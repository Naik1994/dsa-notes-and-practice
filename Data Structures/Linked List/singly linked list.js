// 10 --> 5 --> 16

// this is how LL skeleton look like
// let myLinkedList = {
//     head: {
//         value: 10,
//         next: {
//             value: 5,
//             next: {
//                 value: 16,
//                 next: null
//             }
//         }
//     }
// }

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
    let leaderNode = this.traverseToIndex(index - 1);

    // because the way JS garbage collecter work, memory allocated for old node will be auto cleaned up
    leaderNode.next = leaderNode.next.next;
    this.length--;
  }

  traverseToIndex(index) {
    let remNode = this.head;
    let nodeIndex = 0;
    while (index !== nodeIndex) {
      remNode = remNode.next;
      nodeIndex++;
    }
    return remNode;
  }
}

let myLinkedList = new LinkedList(10);
console.log("myLinkedList -> ", myLinkedList);
myLinkedList.append(5);
myLinkedList.append(16);
myLinkedList.append(13);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
myLinkedList.prepend(1);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
console.log("items -> ", myLinkedList.printList());
myLinkedList.insert(2, 20);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
myLinkedList.insert(20, 40);
myLinkedList.insert(4, 50);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
console.log("items -> ", myLinkedList.printList());
myLinkedList.remove(4);
console.log("myLinkedList -> ", JSON.stringify(myLinkedList));
console.log("items -> ", myLinkedList.printList());
