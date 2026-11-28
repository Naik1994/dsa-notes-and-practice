Hash Tables
Hash Maps, Maps, Unordered Maps, Dictionaries, Objects there are many ways to call this DS
Diferent lanugages have different names and slight variations on hash tables
Objects in JS are type of Hash tables
Almost every language has built in hash tables just like arrays, in JS it is called Objects, Java has Maps
We see them a lot in Databases and caches

basket.grapes = 10000
With array it is difficult to store, in Array we have a index with numbered and value
With hash table or Object we get to set a key which is grapes and a value(key value pair)
way hash tables works, we have the key which is "grapes" and this key is used as the index of where to find the value in memory
Remember with Arrays we had the index which was the number but with hash tables we use grapes as a way to find it in our memory shelf

501 | 1
502 | 3
... ...
711 | 10000 -> grapes

This is done this way using something called hash function(md5, sha1, sha256 etc). All that is going to happen is we are going to pass
grapes to hash function, it does some processing and produces a key into an index where we want to store this value for ex 711 as
depicted above with value 10000. Technically it actually stores key along with value. Hash function get to decide where to put the data
in memory

What is Hash function ?
Simply a function that generates a value of fixed length for each input that it gets.
For example with MD5 hash type function
hello produces MD5 value of 5d41402abc4b2a76b9719d911017c592
This MD5 hash generator is useful for encoding passwords, credit cards numbers and other sensitive data into MySQL, Postgress or other
databases.
An MD5 hash is created by taking a string of an any length and encoding it into a 128-bit fingerprint. Encoding the same string using
the MD5 algorithm will always result in the same 128-bit hash output. MD5 hashes are commonly used with smaller strings when storing
passwords, credit card numbers or other sensitive data in databases such as the popular MySQL.
MD5 hashes are also used to ensure the data integrity of files. Because the MD5 hash algorithm always produces the same output for the
same given input(Idempotent - A function given a input always outputs the same output), users can compare a hash of the source file
with a newly created hash of the destination file to check that it is intact and unmodified.
An MD5 hash is NOT encryption. It is simply a fingerprint of the given input. However, it is a one-way transaction and as such it is
almost impossible to reverse engineer an MD5 hash to retrieve the original string.
For files or passwords that matter, prefer SHA-256 or a password hash such as bcrypt; MD5 and SHA-1 are no longer collision resistant
(means that researchers have found practical mathematical shortcuts that allow them to create two completely different pieces of data
(like two different files, documents, or code scripts) that produce the exact same hash output)
A cryptographic hash function is supposed to act like a unique digital fingerprint for data. Collision resistance is the core security
guarantee that it is mathematically impossible—or at least computationally infeasible—for two different inputs (A and B) to ever
generate the same hash output (H(A) = H(B))

The one benefit why we want to use this in Data structure is that we get really fast data access, all we have to do is to find grapes
is to pass grapes in something like MD5 hash and it generates a number for us and we immeditely know where it is stored in memory.
Jiberish char of 128 bit length will be converted to index based or address based. Unlike arrays we had ordered indexes with hash
tables give it a key and we exactly know where it is stored in memory. Theoritically we might feel this is time consuming to hash keys
then store in memory, underneath the hood because hash tables exist in all lanuages they are implemented with optimum hashing function
that's really fast. As a side note hash functions like SHA256 takes really long time to generate a hash and overly complex function and
that is used a lot in cryptography.

Whatever language we use, we usually assume time complexity or Big O notation of O(1) because this happens really fast in some cases
better than arrays.

Insert | O(1)
lookup | O(1)
delete | O(1) [because these are not ordered we need not to shift indexes like we did with arrays]
search | O(1)

let user = {
age: 54,
name: 'Kylie',
magic: true,
scream: function() {
console.log('ahhhhh!);
}
}

user.age'; //O(1)
user.spell = 'abra kadabra'; //O(1)
user.scream(); //O(1)

Hash tables are amazing and we should be using all the time however there one main problem with hash tables. Our computer will have
limited space and when storing Object type values sometime we might end up storing multiple values in same memory address location
despite hash functions optimized logic to evenly distribute data.

|\|\|\|\|\|\|\|\|\|\|\|\|\|\|\| free memory

      |33|
        ↑

|1| |55|
|\|↑|\|↑|\|\|\|\|\|\|\|\|\|\|\|
Something like above where 55 and 33 ended in same memory location with hash leading to same index value which make it store like
Linked List what we noticed here is Collision as described above
keys buckets
000 | | |x|
John Smith  
 152 | John Smith | 521-1234 |.| -> |x| Sandra Dee | 521-9655 |
Sandra Dee

Both John and Sandra point to same loation and with hash tables we can't avoid this collission with enough data and limited memory
we are always gonna have these collisions. With same location it slows down our ability to access data as we have to iterate over
O(n/k) (k - size of hash table) remove constant it become O(n)
Two common ways to avoid collision, Linked List, separate chaining(above sample diagram, linking overflowing records in a list),
open addressing(probing nearby empty slots), robin hood hashing

Most of the type key and value in hash tables can be of any data type.A function, Object, Array, number, string etc
We can have sometimes keys more than just string, functions as key as well.
In JS key will be stringified and stored(With Object key will be mostly string). With JS ES6 we have Map and Sets
Map -> new Map() allows to create any data type as key and maintains insertion order
Sets -> new Set() another feature very similar to Map only difference is it only stores keys

Each language comes with it's own pre-built versions of Data Structure

Arrays v/s Hash Tables
search O(n) search O(1)
lookup O(1)  
push O(1) lookup O(1)
insert O(n) insert O(1)
delete O(n) delete O(1)

pros of Hash Tables  
Fast lookups\*
Fast inserts
Flexible keys

- Good collision resolution needed

cons
Unordered
Slow key iteration

Hash tables help in improving time complexity with tradeoff more memory
