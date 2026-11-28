# Trees

A Data structure that have what we call hierarchical structure, as opposed to LL and array which are linear
trees can have zero or more child nodes. A tree usually starts with a single root node or a parent node and every child of the tree descends this root node.
It's kind of like inverse tree. And every child of a node descends from only one parent. We have parent child relationship which is unidirectional i.e it is going
one way and also have leaf nodes which are very end of tree DS. Finally within a tree we can have things like sub tree for ex 3 6 7 form a sub tree.

```text
          1          <-- Level 0 (Root)
        / |  \
      2   3   4      <-- Level 1
         / \
        6   7        <-- Level 2
```

Root 1
Parent 1 3
Child 2 3 4 | 6 7
Leaf 2 4 6 7
Sibling 2 3 4 | 6 7

Web pages are created by something called DOM(Document Object model) and is a tree DS
Old Online Chess game before ML used to have Tree DS to make decisions based on which move have the better outcome
Facebook comment section example of tree DS someone can comment on one's comment
Family trees can be represented in a tree DS and for us engineers and programmers we have abstract syntax tree(AST) this is how programs or code usually being run.
Usually we write code and then it gets broken down by machine into abstract syntax tree so that it understands what we wrote down and it uses tree data structure.
An **_Abstract Syntax Tree_** (AST) is a hierarchical tree data structure that represents the syntactic structure of source code without punctuation like parentheses or semicolons

```text
            Assignment (=)
            /          \
    Identifier     BinaryOp (+)
        (total)        /         \
                Identifier     BinaryOp (*)
                (price)       /        \
                        Identifier   Literal
                        (quantity)      (2)
```

The beauty of trees is that we use the same principle as we did in linked list i.e we have nodes and these nodes can contain any type of information that we want
we can just have numbers or anything we want we can contain within a node.

LL technically a type of tree with one single path and it's linear only one way to go from top to bottom versus what we have seen before in a normal tree like above

```text
     [ HEAD ]
        │
        ▼
┌───────────────┐
│  Data: 10     │  <-- Node 1 (Head)
│  Next: 0x200  │
└───────┬───────┘
        │
        ▼
┌───────────────┐
│  Data: 20     │  <-- Node 2
│  Next: 0x300  │
└───────┬───────┘
        │
        ▼
┌───────────────┐
│  Data: 30     │  <-- Node 3 (Tail)
│  Next: NULL   │
└───────┬───────┘
        │
        ▼
     [ NULL ]
```

In tree a node can only point to a child, there is always one entry point which is root but nodes don't really have to reference thier parent. We have many types of tree DS. We will focus main one's used 90% of time

## Binary Tree

Type of tree with few rules
_ each node can only have either 0 1 or 2 nodes
_ and each child can only have 1 parent

```text
          [10]          <-- Level 0 (Root Node)
         /    \
      [5]      [20]     <-- Level 1 (Internal / Parent Nodes)
     /   \        \
   [3]   [7]      [30]  <-- Level 2 (Leaf Nodes)
```

Not a binary tree because of 3 children

```tree
          [10]          <-- Level 0 (Root Node)
         / |  \
      [5] [6]  [20]
```

Each node in a tree represents a certain state very similar to linked list.

```javascript
function BinaryTree(value) {
  this.value = value;
  this.left = null; //represents left side of tree
  this.right = null; // right side of tree
}
```

> Some important terminologies we come accross

Below is a complete full tree i.e no gaps in the tree
Perfect binary tree has all the nodes filled in i.e all the leaf nodes are full there is no node that only has one child
A node either has zero children or two children and also the bottom layer of the tree is completely filled nothing miss

```text
          [1]              <-- Level 0 (Root Node)
         /   \
       /       \
     [2]       [3]         <-- Level 1 (Internal Nodes)
    /   \     /   \
  [4]   [5] [6]   [7]      <-- Level 2 (Leaf Nodes)
```

Perfect binary tree is really efficient and something that is desirable. When binary trees are perfect they will have 2 interesting properties.

1. Number of total nodes on each level doubles as we move down the tree
   - 1st level 1 node
   - 2nd 1+1 2 nodes
   - 3rd 2 + 2 4 nodes
2. No. of nodes on the last level is equal to sum of numbers of nodes on all the others nodes + 1.
   bottom level 4 nodes, from top we have 3 nodes + 1
   By organizing data this way we have half of our nodes on the last level or bottom level, if somehow we can avoid every node, even if the node we are looking for is at the very bottom perhaps there is some efficiencies that we can have. Because of this type of structure we are going to have new big O notation O(log N). With binary search trees we see `O(log N)`

- Level 0: 2^0 = 1; 2 / 2 = 1
- Level 1: 2^1 = 2;
- Level 2: 2^2 = 4;
- Level 3: 2^3 = 8;

Every time you lower the exponent by 1, you divide the result by 2.

- 2^{3}: 2 times 2 times 2 = 8
- 2^{2}: 8 div 2 = 4
- 2^{1}: 4 div 2 = 2
- 2^{0}: 2 div 2 = 1

2^0 derived by remainder from it's above step which is 2 then devided by number itself which is 2 hence 1.
2^-1 becomes 1/2 which is 0.5

by this formula we can find the number of nodes in a tree using 2^h - 1 (h -> height or level)
-1 -> in above binary tree we have 7 total nodes and height of tree is 3 levels deep. so 2^3 - 1 is 8 - 1 = 7
7 is total number of nodes which is not even hence we do -1
The - 1 in the formula \(n = 2^h - 1\) exists because the root level starts with only 1 node instead of 2, and the sum of powers of 2 always falls 1 short of the next power of 2.
the formula \(n = 2^h - 1\) actually applies to a Perfect Binary Tree, where every level is completely filled

Adding Up the Levels

When a tree is completely filled, each level doubles the number of nodes from the level above it. To get the total nodes (n), you add them all together:

- Level 0 (Root): 1 node (2⁰)
- Level 1: 2 nodes (2¹)
- Level 2: 4 nodes (2²)

When you add them up: 1 + 2 + 4 = 7.
Notice that the next level (Level 3) would have 8 nodes (2³). The total number of nodes in all the levels above it (7) is always 1 less than the number of nodes in the next single level (8).

If we simplify this -> log nodes = height (we drop -1 because insignificant)
log 100 = 2
10^2 = 100

To find how many steps (height \(h\)) it takes to search through \(n\) total nodes in a balanced tree, we solve the node formula for \(h\).

1. Start with the maximum nodes (\(n\)) for a given height (\(h\)):
   \(n=2^{h}-1\)
2. Isolate the exponent term by adding 1 to both sides:
   \(n+1=2^{h}\)
3. Take the base-2 logarithm (\(\log _{2}\)) of both sides to bring \(h\) down:
   \(\log _{2}(n+1)=h\)
4. Drop constants for Big O notation:
   In Big O, \(+1\) becomes insignificant when \(n\) reaches millions, and the base of the logarithm (\(2\) vs \(10\)) is ignored because logs of different bases only differ by a constant multiplier. This leaves \(O(\log n)\).

log n simply means based on height the maximum no of decisions while looking for a specific node is log n.
that means instead of visiting every node we perform half or minimum steps to look for node. We go through Binary Search Tree which minimizes those steps instead of visiting every single node. O(log n) -> the choice of next element on which to perform action is one of several posibility and only one needs to be choosen we don't have to check both
We can compare log n to when we looking through phone book we don't search for each and every person instead we can Divide & Conquer based on thier names alphabatically

Full binary tree - simply says that a node has either zero or two children but never one child

```text
Level 0:               [ 1 ]               <-- Root node (2 children)
                      /     \
Level 1:           [ 2 ]   [ 3 ]           <-- [2] has 2 children; [3] is a leaf (0 children)
                  /     \
Level 2:       [ 4 ]   [ 5 ]               <-- [4] is a leaf; [5] has 2 children
                      /     \
Level 3:           [ 6 ]   [ 7 ]           <-- Leaf nodes (0 children)
```

A tree can be full and still be completely lopsided (like a chain going down one side). For a lopsided full tree with 7 nodes, the height is 3, which looks like \(2^3 - 1\), but if you keep adding nodes to one side, the height grows linearly (\(O(n)\)), not logarithmically.

Binary Search Tree(BST) is the most common tree DS allows us to search eficiently which is a subset of binary tree.
Google search might benifit from BST like DS to make search efficient
Binary search tree good for searching, great for comparing things, why would this be better than hash table where we can give it a key and get a item right away. This DS preserves relationships, just the way our folders on our computers to be hash table DS because there is no sort of relationship. Instead we want our folders to have relationships to have parent folder sub folder and a sub folder.
A search tree allows us to preserve this relationship.

BST Rules ->

1. All child nodes in the tree to the right of root node must be greater than current node, to the left decreases
2. A node can only have upto 2 children

Searching and lookup very easy

lookup O(log N)
insert O(log N)
delete O(log N)

Balanced v/s Unbalanced BST ->
If we keep on adding value greater than root node or nodes to the right, tree will start growing one side and becomes linear like Linked List which becomes O(n) linear time

```text
Level 0:      [ 10 ]
                   \
Level 1:          [ 20 ]
                       \
Level 2:              [ 30 ]
                           \
Level 3:                  [ 40 ]
                               \
Level 4:                      [ 50 ]
```

Above one is also referred as right skewed
To find 50, you must visit all 5 nodes one by one. You lose the "divide and conquer" halving benefit completely.

We have several algorithms to resolve Unbalanced tree, it is really advanced one like AVL and Red Black tree which allows us to balance tree. Luckliy they are built-in in most programming languages. (questions won't asked on balancing tree becuase of time consuming)

Pors and cons of using BST ->
Better than O(n)
Ordered
Flexible size

cons ->
No O(1) operations

We need to traverse for any operations, lookup will be lot faster v/s iterating through entire array if array is unsorted
v/s insert and delete are also faster than array unless array adding to the end otherwise arrays have to shift all the indexes v/s BST i.e just O(log n)

Hash tables - Although has table allow us to insert and search at constant time, with BST we have sorted data and structure of parent child relationship which we wont get with hash tables

good thing to keep in mind is BST aren't fastest for anything, remember their operation usually always O(log n), on average usually arrays and object will have faster operations but there are certain conditions where BST outperform them. So BST really do perform well as long as we stay away from edge cases that we discussed and we balance our BST

> Balancing a tree
> Usually in production we need to have balanced tree. There are two type by which we can achieve balanced tree ->

- AVL(Adelson Velsky and Landis) Tree
  a self-balancing binary search tree where the heights of the left and right subtrees of every node differ by at most one
- Red Black Tree
  a self-balancing binary search tree that stores a color bit (red or black) on each node to keep search, insertion, and deletion operations in `O(log n)` time

These automatically re-balances itself, so that we need not to handle all those edge cases where our balance tree turns into a linear unbalanced tree. These topics we need not to code as they are complex and most of the times these solutions are available by some sort of libraries that implements it.

An AVL tree checks the height difference (balance factor) of subtrees and rotates nodes if that difference exceeds 1. In contrast, a Red-Black tree marks the root as black, inserts new nodes as red, and enforces color rules (no two red nodes in a row and equal black-node counts along all paths). When these color rules are violated—such as when the tree grows linearly—it rebalances by recoloring or rotating nodes so the middle-valued node becomes the new black parent and the other two become red children

> Help resources

- [AVL Tree Animation](https://www.cs.usfca.edu/~galles/visualization/AVLtree.html)
- [Red Black Tree Animation](https://www.cs.usfca.edu/~galles/visualization/AVLtree.html)

2 other common type of trees

- heap
  When it comes to heap we are most likely talking about `Binary Heap` just like we had with Binary tree there is only going to be 2 children to a node.
- Trie

#### Binary Heap

Why are these usefull and how different from binary tree.
A binary heap is a complete binary tree where every parent node is ordered relative to its children, either smaller than or equal to its children (Min-Heap) or greater than or equal to its children (Max-Heap)
Every child value lower than parent node which is called `Max Heap` there is also called `Min Heap` which is opposit of this.

1. MIN-HEAP (Parent <= Children; smallest element at root)

```text
        10
       /  \
     15    20
    /  \   /
   30  40 50
```

Array representation: [10, 15, 20, 30, 40, 50]

2. MAX-HEAP (Parent >= Children; largest element at root)

```text
        50
       /  \
     30    40
    /  \   /
   10  20 15
```

These are commonly used when it comes to priority queue.

| operation | Time Complexity |
| --------- | --------------- |
| lookup    | O(n)            |
| insert    | O(log n)        |
| delete    | O(log N)        |

- With array we can randomly access any elements within them using index
- With linked list we can change things dynamically unlike an array but finding something within them is linear time (O(n))
- Heap are little different we can do random access O(n) like with array or hash tables as we know about trees we have to do some sort of traversal. Heaps are good at doing comparitive operation just like saying i want people age value over 33 to grab top nodes instead of going all way down. Heaps are actually used in data storage, priority queue and sorting algorithm

> Note: When we here Memory Heap in Javascript(Heap is simply a heap of memory, free storage region in a memory where we can store arbitrary data) it is not same as Heap Data Structure

Unlike BST, there is no such ordering from left to right, we can swap value from left to right sub tree and they will still be binary heap. Beauty of binary heap is they take least amount of space possible because it is always left to right insertion. We can actually implement binary heap using array only gurantee is parent always greater than children.

`Priority Queue` is a typs of data where each element has a priority and elements with higher priorty served before elements with lower priority. Emergency room where patient with critical condition given priority.

Binary Heap pros ->

- Better than O(n)
- Priority
  -Flexible Size
- Fast Insert

cons ->

- Slow lookup

Binary heaps used when we are interested in finding max or min. Lot of times in binary heap or priority queue we will have a method called find max or find min which is O(1)

#### Trie

A `Trie` is a speciaized tree using in searching most often with text and in most cases it can outperform BST, hash tables an most of DS we are talking about depending on type of search we are doing.

- A Trie (pronounced "try", short for retrieval, and also called a prefix tree) is a tree-based data structure used to store and search a dynamic set of strings efficiently by breaking them down character by character.

A Trie is a tree data structure that stores strings character by character.
Each node represents a single character, and paths from the root down to a
marked node form complete words. Strings that share a common prefix share
the same upper path in the tree.

```text
Stored words: "and", "ant", "dad", "do"
(* = end-of-word flag)

          (root)
          /    \
         a      d
         |     / \
         n    a   o*
        / \   |
       d*  t* d*
```

- Common Uses: Autocomplete, spell checkers, IP routing tables, searching words in dictionary and word games.

- Big O of finding a word in this DS, we will not go through every single node. Instead all we need to do is find length of the word so O(length of the word). If looking for a word AND, all we do is look for word A then n and d. all we do is matching node with length 3.
- When it comes to space complexity Tries also have major advantage because we use prefixes here for example `a` used in diferent word and same with `d` we don't have to store in multiple location instead it is stored in one location and we have children linking to it because of prefixes we save lot of spaces

We haven't gone through every tree data structure available, it is small variations we need to pickup end of the day they are just tree structure with a few different rules applied to them which we can do with a little research.
