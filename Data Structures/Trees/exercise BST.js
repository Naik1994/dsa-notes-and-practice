class Node {
  constructor(value) {
    this.right = null;
    this.left = null;
    this.value = value;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new Node(value);

    if (!this.root) {
      return (this.root = newNode);
    }

    let currentNode = this.root;
    while (true) {
      if (currentNode.value > value) {
        // left
        if (!currentNode.left) {
          currentNode.left = newNode;
          return this;
        }
        currentNode = currentNode.left;
      } else {
        // right
        if (!currentNode.right) {
          currentNode.right = newNode;
          return this;
        }
        currentNode = currentNode.right;
      }
    }
  }

  lookup(value) {
    let currentNode = this.root;

    if (!currentNode) {
      return false;
    }

    while (currentNode) {
      if (currentNode.value === value) {
        return currentNode;
      }

      if (currentNode.value > value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }
    return false;
  }

  remove(value) {
    let result = this.removeNode(this.root, value);
    this.root = result.node;
    return result.removed;
  }

  removeNode(node, value) {
    // Base case: value doesn't exist
    if (!node) {
      return { node: null, removed: false };
    }

    // Step 1: Find the node
    if (value < node.value) {
      let result = this.removeNode(node.left, value);
      node.left = result.node;
      return { node, removed: result.removed };
    }

    if (value > node.value) {
      let result = this.removeNode(node.right, value);
      node.right = result.node;
      return { node, removed: result.removed };
    }

    // Step 2: Node found

    // Case 1: No children
    if (!node.right && !node.left) {
      return { node: null, removed: true };
    }

    // Case 2: Only left child
    if (!node.right) {
      return { node: node.left, removed: true };
    }

    // Case 2: Only right child
    if (!node.left) {
      return { node: node.right, removed: true };
    }

    // Case 3: Two children

    // Find smallest node in right subtree
    let successor = this.findMin(node.right, value);

    // Replace current node's value
    node.value = successor.value;

    // Remove successor from its original position
    let result = this.removeNode(node.right, successor.value);
    node.right = result.node;
    return { node, removed: true };
  }

  findMin(node) {
    while (node.left) {
      node = node.left;
    }

    return node;
  }

  // Iterative approach, solution with recursion might lead to stack overflow when BST becomes highly skewed
  removeNew(value) {
    let currentNode = this.root;
    let parent = null;

    // Step 1: Find the node to remove
    while (currentNode && currentNode.value !== value) {
      parent = currentNode;

      if (value < currentNode.value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }

    // Node doesn't exist
    if (!currentNode) {
      return false;
    }

    // Step 2: Handle node with two children
    if (currentNode.left && currentNode.right) {
      let successorParent = currentNode;
      let successor = currentNode.right;

      // Find the smallest node in right subtree
      while (successor.left) {
        successorParent = successor;
        successor = successor.left;
      }

      // Copy successor value
      currentNode.value = successor.value;

      // Now delete successor instead
      parent = successorParent;
      currentNode = successor;
    }

    // Step 3: Handle zero or one child
    let child = currentNode.left || currentNode.right;

    // Step 4: Reconnect parent to child
    if (!parent) {
      // Deleting root
      this.root = child;
    } else if (parent.left === currentNode) {
      parent.left = child;
    } else {
      parent.right = child;
    }

    return true;
  }
}

let tree = new BinarySearchTree();
tree.insert(9);
tree.insert(4);
tree.insert(20);
tree.insert(1);
tree.insert(6);
tree.insert(170);
tree.insert(15);
console.log(JSON.stringify(tree));
console.log(tree.remove(9));
console.log(tree.remove(15));
console.log(tree.remove(20));
console.log(tree.remove(170));
console.log(tree.remove(6));
console.log(tree.remove(4));
console.log(tree.remove(1));
console.log(tree.remove(100));
console.log(JSON.stringify(tree));

//      9
//   4    20
// 1  6 15  170
