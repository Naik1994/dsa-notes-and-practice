Linked Lists

1. Singly linked list
2. Doubly linked list

Problems with Array

1. static array we only had limited memory to allocate, However both static and dynamic array's can increase thier memory once it hits
   certain limit and double up that memory in another location this operation had performance implication and it cost us O(n)
2. Additionally array's also have bad performance when insert or deletion happens that had to shift indexes all over where that wasn't
   end of array

Problems with Hash Tables

1. They are great, we pretty much store things wherever we want in memory and hash tables will just take care of it. We didn't had to
   worry about some problems came with array, life was good however they weren't ordered

To overcome Hash tables unordered issue we can make use of Linked list does that mean we use LL always ?
Nope there are tradeoffs when it come to DS

LL is one way to solve Collissions we see with Hash Tables

LL is a list that is linked. A list or singly liked list contains a set of nodes, these nodes have 2 elements the value of the data we
want to store and a pointer to next node inline.
First node is called head and the last node called tail. LL are null terminated.

+---------------+---------------+

| Data | Next |
| (e.g., 10) | (Pointer) |
+---------------+---------------+

Head ------------------------- Tail
| ------------------------------|
v ------------------------------v
+------+------+ +------+------+ +------+------+

| 10 | _---+---->| 20 | _---+---->| 30 | NULL |
+------+------+ +------+------+ +------+------+

We can sorted, unsorted, nodes with any sort of data type
const basket = ['apples', 'grapes', 'pears'];

linked list: apples -> grapes -> pears
apples
8947 --> grapes
8742 --> pears
372 --> null

JS doesn't come with LL built however Java does luckily we can build one in JS we have building blocks to be able to build one

Why LL is good or bad ?
LL has sort of loose structure that allows to insert a value in the middle, insert anything we want same for deleting as well

prepend O(1)
append O(1)
lookup O(n) Traversal
insert O(n)
delete O(n)

Iterating over array is easy however LL traversal is time consuming which is O(n), we call traversal cause we don't know when LL end's
We have to use while loop during implementation cause we usually don't know how long the list going to be
Array items are stored next to each other, faster than reading scattered all over memory which is similar for both LL and hash tables
Technically both are O(n) however iterating over LL is quite slower compared to Array however inserts we can do in the middle is lot
better than Array. Deleting nodes also easy. One advantage of LL over hash tables is that there is some sorts of order to LL each node
point to next node

What is pointer ?
A pointer simply a reference to another place in memory another object or another node. In JS we can demonstarate with
const obj1 = {a: true};
const obj2 = obj1; // we just created a pointer or reference

apples -> grapes -> pears

let obj1 = {a: true};
let obj2 = obj1;
obj1.a = 'booya';
delete obj1;
console.log('2', obj2);

In most of the programming languages, computers are going to delete the memory that is unused and becuase it sees that obj2 is still
referring {a: true} location in memory it is not going to delete because there is still pointer to that location in memory.
This is how things get deleted in JS, we call this garbage collection where as soon as we say
obj2 = 'hello' , {a: true} location will get cleaned up because nothing is pointing or referring to it. Because JS is garbage collected
i.e memory is managed automatically {a: true} is automatically collected and deleted.

Doubly linked list is similar to signle LL expect that it links to node before it

Single vs Double
Fairely simple imeplemntation and lesser memory, because of that insert and deletion is faster
Disadvantage can't be iterated or traversed or reversed from back to front, if we loose reference to this.head list will be lost forever
Approproiate to use when less memory, fast insertion and deletion not much searching

Doubly can be traversed both front and back, if to delete previous node no need to traverse from head node
Fairely complex and requires extra memory, extra operations performed to ensure prev property updated
Good when no limitation on memory and good operation on searching for elements such as searching backwards
