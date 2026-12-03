# Sorting

We have inbuilt method .sort in most of the programming languages, sorting is not a problem when we have small number of elements.

```javascript
const letters = ["a", "d", "z", "e", "r", "b"];
letters.sort();
```

We will have problem when input gets larger and larger, kind of like Big O we don't care about small inputs that's easy to do especially with modern fast computers it costs lot of money when we have to perform operations on larger and larger data sets.

For example big companies like google has a ton of websites that are indexed what if they need to sort those websites in a way, perhaps sorting news article based on time of thier release. We are talking about 1000, millions of articles. What about amazon, all about sorting they sort thier products based on category, price, ratings and they have millions of product. Apple has apple store and they list all thier apps in some formal ways sorted order, pod casts in sorted order. Microsoft need to sort all thier logs of data centers around the world, so an incident happens they know from where it is coming. Netflix need to sort shows, movies, tv shoes somehow.

They can't use inbuilt sort method comes with language and they usualy need custom sorted method based on data so that they can lower thier cost and lower the operations that the computers need to do. Most places sort thier data or pre process it. If it is random data not sorted it's really really hard to access. So most of the time we sort the data or preprocess it. For these companies if they do something wrong or they do in an inefficeint way it means loosing lot of money, that's why they ask these questions. What sorting algorithm should we use based on the problem. that's the goal of the section. We have different sorting algorithms available, we have to decide which one to choose.

As more and more data is handled by our computers which is a big trend in computing, sorting and searching are two of the biggest computer science problems in the software world.

We can use sorting with any sort of data.

```javascript
const letters = ["a", "d", "z", "e", "r", "b"];
const basket = [2, 65, 34, 2, 1, 7, 8];
letters.sort(); // ['a', 'b', 'd', 'e', 'r', 'z']
basket.sort(); //[1, 2, 2, 34, 65, 7, 8]
```

In javascript sort method converts input into string and then compares. which is why we don't see the expected output with numbers. The default sort order is according to string unicode code points. Each javascript engine will have it's own implementation chrome v8 might differ from firefox one so it is dependent on browser. Different programming languages will have different implementations of sort method.

- 65 -> '65'.charCodeAt(0) -> 54
- 7 -> '7'.charCodeAt(0) -> 55

```javascript
const basket = [2, 65, 34, 2, 1, 7, 8];
basket.sort(function (a, b) {
  return a - b;
}); // [1, 2, 2, 7, 8, 34, 65]
```

- sort(compareFn)
  A function that determines the order of the elements. The function is called with the following arguments:

  a -> The first element for comparison. Will never be undefined.

  b -> The second element for comparison. Will never be undefined.

  It should return a number where:
  A negative value indicates that a should come before b.
  A positive value indicates that a should come after b.
  Zero or NaN indicates that a and b are considered equal.
  To memorize this, remember that (a, b) => a - b sorts numbers in ascending order.

  If omitted, the array elements are converted to strings, then sorted according to each character's Unicode code point value.
  Return value -> The reference to the original array, now sorted. Note that the array is sorted in place, and no copy is made.

The time and space complexity of the sort cannot be guaranteed as it is implementation depedent.

```javascript
const spanish = ["único", "árbol", "cosas", "fútbol"];
spanish.sort(); // ['cosas', 'fútbol', 'árbol', 'único']
```

Because of unicode characters the a with accent on it is not the atual a that would come before c. To solve this we have create a custom sort method.

```javascript
spanish.sort(function (a, b) {
  return a.localeCompare(b); // localeCompare method returns a number indicating whether a reference string comes before or after or is the same as the given string in sort order
}); // ['árbol', 'cosas', 'fútbol', 'único']
```

Sorting algorithms `O(N log N)` ->

- Radix Sort
- Quick Sort
- Heap Sort
- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort
- Counting Sort

Most likely we don't write these sorting algortihms from scratch, frameworks do for us but we do have to know how they work.

These are elementry sorts, they are very simple basic sorting algorithms we usually think of when somebody asks us to sort something.

- Bubble Sort
- Selection Sort
- Insertion Sort

Below one are complex one's but most of the time more efficient than above one's.

- Merge Sort
- Quick Sort

## Bubble Sort

`Bubble sort` is a simple comparison based sorting algorithm that repeatedly swaps adjacent elements if they are in the wrong order, with worst‑case time complexity `O(n²)` and best‑case `O(n)`. space complexity O(1). This process continues until the list is sorted, with larger elements "bubbling" to the end in each pass.

This is one of the simplest sorting algorithm and but also one of the least efficient algorithm.

## Selection Sort

`Selection sort` is an in‑place comparison-based sorting algorithm that repeatedly selects the smallest remaining element and swaps it into its correct position, running in O(n²) time and O(1) space.

This is also one of the simplest possible ways to sort the list. Algorithm works by scanning list of elements for the smallest element for the one in the first position

## Insertion Sort

`Insertion sort` is a simple, in‑place, stable sorting algorithm that builds a sorted list one element at a time by inserting each new element into its correct position; it runs in O(n²) on average and O(n) in the best case.

Until this point above algorithms were not much efficient, insertion sort is also not much efficient either however there will be cases where this will be faster. This is useful in times when we are pretty sure list is almost sorted. In best case scenario we get O(n) or linear time.

All above sort algorithms are called elementary sorts. They are okay but they have nested for loops and most of the time it is `O(n²)` which was little slow, can we do it better ? which leads to new time complexity `O(n log n)` which is possible by merge and quick sort which uses devide and conquer technique.

## Merge Sort

`Merge sort` is a stable, divide‑and‑conquer sorting algorithm that recursively splits a list into halves, sorts each half, and merges them in linear time, achieving consistent O(n log n) performance

This is one of most efficient way's to sort the list, typically it is going to perform better than most of the other sorting algorithms however it is little complex as it uses devide & conquer approach and uses recursion.

n log n -> First part n comes from the fact that we are still comparing everything. We have to look at each item and compare in order to sort them

## Quick Sort

`Quick sort` is a divide-and-conquer sorting algorithm invented by Tony Hoare that picks a pivot element, partitions the array so smaller elements sit on the left and larger elements on the right, and recursively sorts both sides

Just like merge sort it's a devide and conquer algorithm with time complexity `O(n logn n)`

1. How Quick Sort works
   The basic idea:
1. Choose a pivot element.
1. Move smaller elements to the left of the pivot.
1. Move larger elements to the right of the pivot.
1. Recursively apply the same process to the left and right partitions.

![alt text](image.png)

We pick a random pivot, from above picture it's 4 last item in the array, we work towards moving all the greater items to it's right and lesser to it's left. We start comparing with 4. We compare 3 first item with last item which pivot 4, 3 is less than 4 so no swap.
next 7 is higher than 4, so we need to move 4 to left position to move 7 to right because of 7 and 4 need to move to left we have 5 left to 4 so we move 5 into 7 position. [3, 5, 8, 5, 2, 1, 9, 4, 7]. This goes on till no more elements left to compare and pivot or 4 in the middle. [3, 1, 2, 4, 5, 8, 9, 5, 7]. After this we devide left to 4 and right to 4 then same sorting rule happens by picking new pivot among devided once then merge into sorted list.

Quick sort is realy helpful, both quick and merge sort are most used sorting algorithms. Quick sort's space complexity is really good compared to merge sort O(log n) however it's worst case is `O(n²)` because the pivot can be smallest or largest in the list then we might not be splitting list into half due to which we have really need to ensure to pick good pivot for quick sort. In such cases merge sort can be better. If your list is presorted for whatever reasons and in that list if we pick pivot to be first or last item then sorting will take really long time because list can't be split into half.

Ideally in a quick sort we pick pivot intelligently based on our list. In quick sort there is a lot of variant to it and different implementations. Quick sort is pretty fast on average however it can be bad sometime because of worst case

When to use what kind of sorting algorithm ?

- Insertion sort should be used with few items or small and items mostly sorted, uses little space and easy to implement.
- bubble and selection sort will be never used in practical scenario, mostly used for teching purposes to set foundation
- merge sort is best and best, average and worst case is always O(n log n), worried about worst case scenario, always use merge sort. If we want to sort inmemory on our machine and worried about space complexity then merge sort is expensive cause of O(n) space complexity however if we had huge files that can't be sorted in memory external sorting then merge sort is good
- Quick sort is better than merge with less space complexity, only down side is worst case if we don't pick pivot properly we could ave really really slow sorting
- Heap sort by looking at space and time complexity is better than both merge and quick sort with time complexity best, average, worst O(n log n) and space O(1). We can use this when there inmemory sorting(no much space or memory, merge sort) and worried about worst case(Quick sort) but most of the time we might use merge or quick sort

All the above learnt algorithms are comparision type which leads to O(n log n). Can we beat O(n log n) ?

We have to sort by compare every item to each other. We can improve this if we don't do comparision which leads to non comparision sort algorithms

- Counting sort
- Radix sort

We are going to use the way numbers and data stored on our computers in 0's and 1's and take advatage of that for sorting. We will have data stored somethng like this 01010001, we can use this knowledge to sort something but these are complex. They only work with number of integers in restricted range. range 0 to 100 small range then we can use something like these but it won't work on any other type of data expect numbers unlike merge and quick which is universal can work with any type of data. Still on average non comparision algorithms seems to be slow.

> Sorting algorithm questions

1. Sort 10 schools around your house by distance // insertion sort
   input is only 10, it's farely small we need sopmething simple, insertion sort fast on small data and space complexity O(1), data may be nearly sorted
2. ebay sorts listings by the current Bid amount //
   something like radix or counting sort usually a number between 1 dollar to 50000 probably even less 0 to 100 numbers, because fixed length integers to beat O(n log n) knowing numbers are within range
3. Sport scores on ESPN
   decimal format, lot's of different sports, we are gonna use Quick sort because scroes can be different mostly not sorted inmemory may be not possible because of huge data
4. Massive database (can't fill all into memory) needs to sort through past year's user data
   sort extrnally can't store inmemory ton of data sort by some sort of date, we might have to use merge sort since data is huge
5. Almost sorted Udemy review data needs to update and add 2 new reviews // insertion sort
   massive list of udemy reviews, although data is huge assuming most of previous data is almost sorted
6. Temparature recors for the past 50 years in canada
   radix or counting sort if temparatue doesn't have decimal values, interger number between small range. If decimal places data available then we might use quick sort to avoid space complexity
7. Large user name database needs to be sorted, data is very random // merge sort
   If we have enough memory and not too expensive then merge sort
   or use quick sort if not worried about worst case and that username database not that large just to save memory
8. you want to teach sorting for the first time // bubble sort, selection sort

In Javascript we don't any hard requirement to use specific sorting algorithm to use. We have ECMA but doesn't specify one, different browsers have thier own JS engine, chrome V8 mozilla it's own, safari it's own. Mozilla uses merge sort for sorting. chrome uses quick and insertino sort for smaller array
[1, 2, 3].sort()
