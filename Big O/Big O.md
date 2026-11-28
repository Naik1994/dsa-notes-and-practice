Big O Asymptotic Analysis
https://www.bigocheatsheet.com/

Data Structures + Algorithms = Programs
DS -> different ways to store data
Algo -> functions or ways to use DS to write our programs (our instructions for machine)

How well a problem is solved

What is good code ?

1. Readable
2. Scalable (represented by Big O)
   |- Time(runtime) and Speed (how fast is our runtime of the code, how much time does it take, how many operations does it cost)
   Speed usually indicated by CPU. How long it takes the algorithm to run
   |- Memory (Computers will have limited memory) RAM. Memory that is required by the algorithm

Big O is all about how well we can scale
Big O says which function, algorithm or code is this ? When it comes to good code we are concerned about readability
and scalability
Big O allows us to measure the idea of a scalable code. But why do we care ? no such thing called free, you save time and money
for a company you are a superstar. knowing how much memory and time it takes is very critical and those are expensive thing for
a compamy or a product.
Big O used to describe how efficient we can run a code
Big O defines upper bound, we always look at worst case scenario so we can be prepared when time comes

keep in mind -> data needs to be sufficient to talk about Big O. It's about scaling, if your function is linear time but input
is always 7 items then linear time algorithm better than constant time algorithm

Which code is best ?

1. Readable (clean code, maintainable)
2. Memory (Space Complexity) memory usage of code O(space )
3. Speed (Time Complexity) has the O(time Complexity which is efficient)

Space Complexity ->
When a program executes It has two ways to remember things the heap and stack. Heap is where we usually store variables that
we assign values and the stack is usually where we track function calls
what causes space Complexity ?
variables
data Structures
function calls
allocations

space Complexity of below function is O(1), we are not allocating any variables instead loop initializer let i = 0;
function boooo(n) {
for(let i = 0; i < n.length; i++) {
console.log(i);
}
}

space Complexity of below code is O(n), by removing neglecting constant O(1), array push happens as many times as n grows
function arrayOfHiNTimes(n) {
let hiTmes = [];
for (let i = 0; i < n; i++) {
hiTmes.push("Hi!");
}
return hiTmes;
}

Sometimes there is trade off b/w saving space or time, we need to decide which one we are going to optimize for

Twitter Excercise ->
Thinking of Big O notations during design without programs
question -> Need to develop a button beside user profile on website which returns latest or oldest tweet of a user

let tweet = ['Hi', 'my', 'teddy'];
latest -> array[0] //O(1)
oldest -> array[array.length - 1] //O(1)

if we store date within object
let tweet = [{tweet:'Hi', date: 2012}, {tweet: 'my', date: 2014}, {tweet: 'teddy', date: 2018}];
we have to compare each tweet to other to compare date and decide latest tweet seems like nested array O(n^2)
by looking this we might have to change the design on storing value in different format in order to avoid in efficient code
think long term, scalabable code

what is the operation or Big O notation of below ?
'hgvkidsfnlksdfgnl'.length //O(1)

depends on programming language, need to know how method work here .length
In JS, .length property is built in each string, simple look up not a function property of an object

We don't have infinite amount of resources, we have to be careful with code how we utilize these resources that alone makes
us better engineer

Rule Book ->
Rule 1: Worst case
When calculating Big O always think about worst case scenario
considering findNemo example, best case scenario is finding nemo at 0th index in inputArray and last index is worst case scenario. Considering input is dynamic always we think of worst case scenario always
inputArray = ['dory', 'bruce', 'marlin', 'gill', 'bloat', 'nigel', 'squirt', 'darla', 'hank', 'nemo']
function findNemo(array) {
for (let i = 0; i < array.length; i++) {
if (array[i] === "nemo") {
console.log("Found Nemo!");
}
}
}

Rule 2: Remove constants
Big O of below function is (1 + n/2 + 100)
However we drop constants, as n gets bigger and bigger adding another 100 is negligible
so finally it becomes O(n), even if there is 2 loops it will become O(2n) so if we drop constant which is 2 then it becomes O(n)
function printFirstItemThenFirstHalfThenSayHi100Times(items) {
console.log(items[0]);

        let middleIndex = Math.floor(items.length/2);
        let index = 0;
        while(index < middleIndex) {
            console.log(items[index]);
            index++;
        }

        for (let i = 0; i < 100; i++) {
            console.log("Hi!");
        }
    }

Rule 3: Different terms for inputs
If 2 loops iterated on same input then it becomes O(n)
however as per above rule, if we choose different input for different loop then Big O becomes O(n + n) as input may vary
function compressBoxesTwice(box1, box2) {
box1.forEach(box -> console.log(box));

        box2.forEach(box -> console.log(box));
    }

O(n^2) - Quadratic time (Horrible) -> everytime no of elements increase i.e if we have 3 elements no of operations increases by 9 (3^2)
When 2 loops followed one after another within a function we will add it (n + n)
however if we have nested loop then we multilply (n\*n) leads to O(n^2)

const boxes = [1, 2, 3, 4, 5];

function logAllPairs(input) {
for (let i = 0; i < input.length; i++) {
for (let j = 0; j < input.length; j++) {
console.log(input[i], input[j]);
}
}
}

Rule 4: Drop non dominants  
 below functions Big O is (O(n + n^2)) however rule say's drop non dominant terms i.e we care most important term.
in this case we drop n so O(n^2) because size of input increases size of n^2 is more important than n
example -> O(x^2 + 3x + 100 + x/2) as x grows x^2 grows significantly compared to others hence it becomes dominant and other
value will be dropped so becomes O(x^2)

```javascript
function printAllNumbersThenAllPairSums(numbers) {
  numbers.map((num) => console.log(num));

  numbers.map((num1) => {
    numbers.map((num2) => console.log(num1 + num2));
  });
}
```

`O(n!)` -> oh no, Factorial (most expensive one) it means adding a nested loop for every input we have
not going to see practically (You are adding a loop for every element)
