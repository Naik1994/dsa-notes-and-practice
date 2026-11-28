Stacks and queues are both similar and called linear Data Structures.
Linear Data Structures allow us to traverse sequentially one by one in which only one data element is directly reachable.

These can be implemented in similar way and main difference is how data items get removed from DS.
Unlike array, in stack and queue we don't have random access operation, we mainly run commands like push, peak and pop
all of which deal exclusively with elements at the beginning or at the end of DS. This might sound limiting as we usually access
first or last element.
We can build stacks and queue using arrays and linked list however unlike arrays we have less methods or actions we can perform on
stacks and queues. It is good to have higher level DS which are built on top of lower level one's to limit operations we can do on them
By that we can control whoever uses these DS performs right operations that are efficient.

Stacks ->
Think of them like plates. We ave one plate and then another plate kept on top of it and we can kind of access top plate always. This is called LIFO(Last In First Out). The last item comes in is the first one that come's out.
Stacks are very important in lanuage specific engine. JS engine works using stacks and queue. We have something called stackoverflow which occurs when we write bad code.
Most programming languages are modelled using stack architecture in mind. And when a functions get's called in a programming language
usually they follow this model of last in first out. A function within a function within a function is called and we start popping
those functions untill we get to very beginning.
Another usefull way we might use stack is browser history, back and forth from when website to other when we hit back button that's uses stack. When typing something and doing undo or redo, ever wonder how it works, the idea comes from stacks. i.e you store previous state in memory such that the last one appears first. This is something we can do with stack.

There are main methods, we have others but less used.
lookup O(n)
pop O(1) remove item from end
push O(1) add item to end
peek O(1) View the top most plate

Queues ->
Best way to think is like an entrance to roller coaster, the first person arrives in line gets to go first. This is called FIFO(First in First Out) The first item in the queue gets accessed first.
Queues used in lot of programming problems. If we had any sort of waitlist app to perhaps buy tickets for a concert that uses queues. A restaurant app where we checkin to restaurat to see if we can get a table, uber or lift the first one to request the ride get's the priority. A printer, first request submitted first will be processed first.

lookup O(n)
enqueue O(1) add item to beginning
dequeue O(1) remove item from beginning
peek O(1) what's the first item that is going to come out

Why would you not use an Array to build Queue ?
Because it is inefficient as we will be removing first item in the list re-indexing or re-shuffling might happen for rest of the items
So creating a queue from arrays although you can do it is really bad.

JS doesn't have it's own stack and queue inbuilt.

We can implement stacks using Arrays or Linked List however which one is better ?
Arrays, cause we always remove from the end which avoids reshuffling of items address.
Arrays allow something called cache locality which makes them technically faster when accessing items in memory because they are right next to each other.
cons -> either static or dynamic Arrays, as soon as it reaches limit, it is going to double up memory which leads to new memory and reshuffling or items
LL -> We will have tail reference however we need to modify or keep track on both head and tail which causes extra memory
LL have items scattered all over memory so accessing might be slow.
Advantage is these are dynamic memory, we can keep adding things

youtube
udemy.com
google

Queueus can be implemented both using Arrays and LL however which one is better ?
Arrays -> removing from beginning causes index reshuffling or readdressing O(n operation)
LL -> head reference accessible easily and only one place to alter as no tail change. O(1) operation
Matt -- Joy -- Samir -- Pavel

pros of both stack and queue ->
Fast operations
Fast peek
Ordered

cons ->
slow lookup
