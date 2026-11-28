# Algorithm

Algorithms are just functions that programmers write. A two line function is technically an algorithm a thousand line algorithm that sorts through images is also an algorithm. An algorithm are simply stpes in a process that we take to perform a desired action with computers.

If we goto wikipedia and search for list of algorithms the list is pretty endless, there are a lot. It's impossible to know all of them, We can create one or use other algorithms that are popular and well established.

If we combine our knowledge of DS, algorithms allow us to use language, built in DS like array's and object or primitives such as integers, boolean and even custom data types like we did when we used class key word to create stack queue binary search trees. Well algorithms allow us to use these DS to perform actions on that data.

```
Data Structures + Algorithms = Programs
Class {} + function() = Programs
```

We will go through most common interview asked Algorithms. Big O and Scalability of code is important as companies get larger and larger. By learning listed algorithms we will be able to do majority of scaling we need to improve our progrqams.

- Sorting
- Dynamic Programming
- BFS + DFS (Searching)
- Recursion

### Recursion

Recursion isn't technically an algorithm, it's more of a concept that we are going to use to write some really interesting algorithms. When we go to sorting and searching we will be using recursion a lot and common topic when it comes to interview.

What is recursion ?

When we searching for files on computer, for example when on desktop searching for music or mp3 files, we can't just look at one folder, we have to look at folders recursively to find all music.

For example if we want look for files within a repository, we can do `ls` on linux machine which lists files and folders but if we want to list all files including folders we need to use `ls -R` -R is recursive which lists all files including sub folders.

`Resursion` is when we define something in terms of itself. Simply it's a function that refers to itself inside of the function.

```javascript
function inception() {
  inception();
}
```

A function calling itself. It is really good for tasks that have repeated sub task to do. kind of like folder in above example list files is a task and we call list files again inside sub folders to print all files.
