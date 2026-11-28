Arrays - some time called list organizes items sequentially i.e one after another in RAM
In our computer memory it will be one after another. Arrays have list amount of rules and because stored in contineous memory i.e
in order they also have small foot print of any DS. So all you need is to store some data and iterate over it i.e one by one step by
step especially if you know indices array's are best
0 Juice
1 Apple
2 Cheese
3 Kale
4 Mango

lookup/ access | O(1)
push | O(1)
insert | O(n)
delete | O(n)

const strings = ["a", "b", "c", "d"];
above array will consume 16 bytes of storage considering 1 item consumes 4 bytes of space 4 \* 4 = 16
for. ex first item computer looks up 'a' in an encoding table like ASCII. The decimal ASCII value for lowercase 'a' is 97
The decimal number 97 is converted into an 8-bit binary number
97 ÷ 2 = 48 remainder 1
48 ÷ 2 = 24 remainder 0
24 ÷ 2 = 12 remainder 0
12 ÷ 2 = 6 remainder 0
6 ÷ 2 = 3 remainder 0
3 ÷ 2 = 1 remainder 1
1 ÷ 2 = 0 remainder 1
Reading the remainders from bottom to top yields 1100001, or padded to an 8-bit byte: 01100001

In a 32-bit system, the core binary value for the character 'a' remains exactly the same (01100001), but how it is padded, aligned, or processed in memory depends entirely on the data type or the CPU register size used by the software.

Memory Allocations for 'a' on a 32-Bit System

Data Type Memory Size Binary Representation in Memory Memory Layout Breakdown
char (Standard) 1 Byte (8 bits) 01100001 Stored as a single byte. 32-bit systems can still read/write individual 8-bit bytes.
wchar_t / char32_t 4 Bytes (32 bits) 00000000 00000000 00000000 01100001 Padded with 24 leading zeros to fill a full 32-bit word
(assuming Big-Endian layout).
CPU Register 4 Bytes (32 bits) 00000000 00000000 00000000 01100001 When the character is loaded into a 32-bit CPU register
(like EAX in x86 architecture) for processing.

Important: Endianness (Byte Ordering)

Because a 32-bit system processes data in 4-byte chunks (words), the order in which those bytes are physically laid out in RAM
changes based on your system's architecture when it is stored as a 32-bit wide character:
Little-Endian (Most common: Intel/AMD x86 processors): The least significant byte is stored first.
\(\text{Memory\ Address:\ }[0x00]=\mathbf{01100001} [0x01]=00000000 [0x02]=00000000 [0x03]=00000000\)
Big-Endian (Network protocols, some ARM/MIPS): The most significant byte is stored first.
\(\text{Memory\ Address:\ }[0x00]=00000000 [0x01]=00000000 [0x02]=00000000 [0x03]=\mathbf{01100001

2 types of Array ->

1. Static
   fixed in size, need to specify size of Array or number of elements ahead of time
   we allocate memory like if 7 items added, reserve 7 shelves in RAM hence we can't add new item any more
   lookup/ access | O(1)
   push | O(1)
   insert | O(n)
   delete | O(n)

2. Dynamic
   But above limitation can be overcome using dynamic array. It allow us to copy or rebuilt array in new location with more memory
   lookup/ access | O(1)
   append | O(1) or it can be O(n) // const strings = ["a", "b", "c", "d"]; in JS memory will be initially allocated for 4
   items, when new item added al items will be copied and added to diff location which makes it O(n)
   insert | O(n)
   delete | O(n)

// C++
int a[20]; i want an array that has space for 20 items
int b[5] {1, 2, 3, 4, 5} if we need to add new item we have to copy whole item to new location with new item

Luckily in Javascript, we never really allocate a memory, in Java we have ArrayList in case of Dynamic array, they automatically
allocate memory according to increase in size of array however memory management will become little problem with these higher language
but with c++ low level language it can be faster since better memory management

1. How to build one
2. How to use it

Most of the common DS are well known and already implemented in most languages because they are so usefull
but we can also build our own DS whatever we want from scratch. As we find out most data structures are built on top of other DS

pros ->
Fast lookups
fast push/ pop
Ordered

cons ->
Slow inserts
Slow deletes
Fixed size (if using Static array)
