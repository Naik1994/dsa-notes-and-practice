Data Structure - collection of values
Algorithm - the steps or processes we put into place to manipuluate these collection of values, it's what allows us to write progams
DS + algo = Programs
A person who knows how DS and algo work can write great program, these are timeless.
No matter what programming language you use, whether you prefer one library with other, whether you write code in angular or react
in front end or game developer underneath it's all DS and algos.
If you understand these then you can tackle all sorts of technical problems
It is important to know latest JS syntas or library those think change, if we know fundamental though any problem we can make
right decision.

DS is a collection of values, and values they can have relationships among them and they can have functions applied to them.
Each one is different in what it can do what it is best used for. Most important to take away each DS is good and is specialized for
it's own thing

DS simply a file cabinent of different types, you have backpack, drawers, fridge, folder for files, packing box for toys
Each one of these containers are usefull for thier own thing, We can't put food inside a drawer becuase yogurt can go bad
DS is a way for us to organize the data, retrieve data very easily
There are ton of Data Structures however we might use mostly 5-6 only
we can store things like Numbers, strings, boolean
arrays and object in JS example of DS
Each one will have thier own tradeoff one is better than other in some aspect that's why they exist each one for own specific case

2 parts to understand in DS ->

1. How to build one
   They are already pre-built most of the time
2. How to use it
   Most imp is which one to use over other, we kind of saw in solve coding section object v/s array, based on diff scenario we need to
   store data in different format

Computer to run code it need to keep track of variables, number, strings, arrays. these stored in RAM
Storage - we store things like video, music files documents and these can be disk drive, flash drive, ssd. Storage is persistant
permanent. When laptop turned off, it will be still there with RAM we loose the data
Why don't we always use storage ? cause persistant storage is slow becuase computer run by CPU(little worker that does all the
calculation we need, it does actual work inside computer). This cpu need access to RAM and storage but it can access information in
RAM is faster.
For ex:- when running chrome, imagine we have code var a = 1; (offcourse we have thousands of code) when we run chrome, we run cpu to
do so. When a variable is declared, script to run google chrome, it is going to hold in RAM. But once we turnoff or close chrome we
wanna be able to reopen it. That's what we do when we save application on computer we store on storage.
Next time we open cpu grab the program from storage so it can use it again. And for chrome to run fast, run smaller script it is going
to keep that information on RAM

On Laptop or computer
Processor 2.7GHz Intel Core i7 -> CPU
Memory 16 GB 2133 MHz LPDDR3 -> RAM
Storage 500 GB Flash Storage/ SSD -> ROM (Persistant storage)

Think RAM like massive storage area kind of like DS, the area has selves that are number we call these addresses and it's really big
selve that holds lot of information and it allows us to run programs on our computer. Each of these selves holds what we call 8 bits
or numbers 00000001. A bit is tiny electrical switch that can be turned on or off (1 or 0). And 8 bits is called a byte. Each selve has
1 byte of storage. and cpu is connected to something called a memory controller and memory controller does the actual reading of this
memory as well as writing this memory as selve might be blank sometime. this direct connection to the cpu is important because cpu asks
RAM what's in selve 0, and memory controller has connection individually to all selves. That is important it means we can access 0
selve and immediately access 7th selve or 10781 selve without having to climb down or step down. RAM means we can access memory really
fast because we have these connection any selve we want. We just need to know which selve we are looking for.
The close the information is to the cpu lesser has to travel the faster a program can run. Computers are actually tuned to get extra
speed boost when reading memory address that are closed to each other. A computer can access address 0 and 1 lot faster that address
0 and 1000 becuase these are lot closer. And to further optimize this, our computer also has cpu cache, where cpu has tiny memory where
it stores copy of stuff really recent called cache. something we commonly here is LRU cache. chorme as example, we turn on, cpu loads
if we visited hacker news.com it is going to load up information in memory or may be even in cache if it can hold.

| CPU      |                        | Address RAM |
| -------- | ---------------------- | ----------- |
| 00000001 | ->                     | 0 00000001  |
| 00000001 | -> Memory controller-> | 1 00000001  |
| 00100001 | ->                     | 2 00100001  |
| 01100001 | ->                     | 3 01100001  |

So why is this important for DS ?
DS are ways for us to store information. if we want to store information var a = 1 we represent integer in 32 bits. that is below 4
block size of RAM
0 00000000
1 00000000
2 00000000
3 00000001

Now it is 64 bits with more and more upgrades. this way we can store number of 1 within block of 32 bits so address 0, 1, 2, 3 holds
value of 1
8 bit (11111111) can hold 255 bits of information
16 bit -> 65536
32 bit -> 2147483647
64 bit -> 9223372036854775807

representing 256 in 8 bit system is really tough. For example Math.pow(6, 1000000) JS can't represent or actual result number as it is
too big to store so it returns Infinity or represens beyond threshold value.

DS is an arrangement of data, we can define way we can interact with data and how it is arranged in RAM. Some DS in RAM are organized
right next to each other, some are arranged apart from each other and they have different pros and cons. Our goal is to minimize the
operation that we need to do for the CPU to get the information, for the CPU to write the information that is why DS is so powerfull.
we are thinking about low level. Now we have a way to think how DS actually effect process of our computers and how we can use what we
know about computers now to write great code.

There are quite a few DS we can be asked in Interview, there are lot many however as listed on wiki.
90% of time, we use below ones ->
Arrays, stacks, queues, Linked Lists, Trees, Tries, Graphs and Hash Tables

Algorithms ->
Sorting, BFS + DFS (Searching), Dynamic Programming and Recursion

Each language has thier own datatypes or built in data types/ JS has numbers, strings, booleans and strange one like undefined
And each language has DS to organize these data types, for ex we have arrays and object in JS which allows us to Structure and organize information such as primitive data types
or even hold more complex one like having an array containing multiple objects.

We do have diff language have diff access to some DS. However some languages come DS built in, in JS we have arrays and objects doesn't mean we can't use other DS
we can built our own. If JS doesn't have stack, we can build one

> Operations on DS

1. Insertion - add a new data
2. Deletion - remove data
3. Traversal - access each data item exactly once
4. Searching - find out the location of data item if it exists in a collection
5. Sorting - having data sorted
6. Access

---

[List of DS](https://en.wikipedia.org/wiki/List_of_data_structures)

[Computer Memory](https://statmath.wu.ac.at/courses/data-analysis/itdtHTML/node55.html)

[Registers and RAM: Crash Course Computer Science #6](https://www.youtube.com/watch?v=fpnE6UAfbtU)
