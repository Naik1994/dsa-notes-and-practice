# Graph

Graphs are one of the most usefull and used DS in computer science when it comes to modeling real life. In short graph is simply a set of values that are related in a pair wise fashion. It looks like a little netwrok, there is connections to different nodes.

In a graph each item is called a node or vertex. Nodes are then connected to edges. Lot of use cases of graph, we can use to represent family tree, netwroks in www, roads one city to other that are connected, facebook uses for thier social netwroking, amazon uses for thier recommendation engine and google maps uses graph to determine shortest path.

```mermaid
graph LR
    %% Define nodes as circles
    1((1))
    2((2))
    3((3))
    4((4))
    5((5))
    6((6))

    %% Visible connections
    6 --- 4
    4 --- 5
    4 --- 3
    5 --- 2
    3 --- 2
    5 --- 1
    2 --- 1

    %% Invisible links to force top/bottom positioning
    5 ~~~ 3
    1 ~~~ 2
```

These are all graph smaples even linked list and trees is a graph
![alt text](image.png)

Certain charactaristics which determine a graph or describe a graph

- Directed

```mermaid
    graph LR
    A((A)) --> B((B))
    B((B)) --> C((C))
    C((C)) --> A((A))
```

- Undirected

```mermaid
graph LR
    A((A)) --- B((B))
    B((B)) --- C((C))
    A((A)) --- C((C))
```

- Undirected and unweighted (e.g., Social Network)

```mermaid
graph LR
    Alice((Alice)) --- Bob((Bob))
    Bob --- Charlie((Charlie))
    Alice --- Charlie
```

- Directed & Weighted (e.g., Network Routing / Flight Costs)

```mermaid
graph LR
    Start((Start)) -->|5| NodeA((A))
    Start -->|2| NodeB((B))
    NodeB -->|1| NodeA
    NodeA -->|3| End((End))
```

![alt text](image-1.png)

- Cyclic or Acyclic -> vertices connected in a circular fashion v/s we can't do that Cyclic are very common in weighted graph such as google maps
  ![alt text](image-2.png)

Partial map of internet represented using graph
![alt text](image-3.png)

Unweighted, undirected, cyclic
![alt text](image-4.png)

Weighted, undirected, cyclic
![alt text](image-5.png)

Directed, unweighted, acyclic (No way to go back)
![alt text](image-6.png)

Weighted, Directed, acyclic
![alt text](image-7.png)

Directed Acyclic Graph (Project like IOTA uses which is a block chain project)
![alt text](image-8.png)

> Building our own graph
> We have already learnt tools to build graph. Graphs are built on top of other DS. Using trees and linked list (graph -> we have a node with children and different pointers)

Three ways of building graph
![alt text](image-9.png)

1. Edge List
   - We can build something like below using array. The array simply says connection between two vertex.
     ```javascript
     const graph = [
       [0, 2],
       [2, 3],
       [2, 1],
       [1, 3],
     ];
     ```
     it simply says 0 connected to 2, 2 connected to 3 and 1, 1 connected to 3
2. Adjacent List
   - We can build a graph where array index is the node and value is it's neighbours
     we can use arrays, object, linked list
     ```javascript
     const graph = [[2], [2, 3], [0, 1, 3], [1, 2]];
     const objectFormatGraph = {
       0: [2],
       1: [2, 3],
       2: [0, 1, 3],
       3: [1, 2],
     };
     ```
     index 0 i.e node 0 connected to node 2
     index 1 conected to 2, 3
     index 2 cnnected to 0, 1, 3
     index 3 connected to 1, 2
3. Adjacent Matrix
   - This matrix is simply going to have 0's and 1's indicating whether the node `x` has a connection to node `y` 0 means No 1 means Yes and if we have a weighted graph we can actually add weights instead of 1 and 0.
   ```javascript
   const graph = [
     [0, 0, 1, 0],
     [0, 0, 1, 1],
     [1, 1, 0, 1],
     [0, 1, 1, 0],
   ];
   ```
   index 0 has connection to 2 i.e nodes in order 0, 1, 2, 3 represented by 0, 0, 1, 0 and 1 is only for node 2 which is Yes
   index 1 has connection to 2, 3
   index 2 has connection to 0, 1, 3
   index 3 has connection to 1, 2

> pros of graph
> Relationships
> when it come to performance and Big O it gets a little bit complicated because there are so many different types of graph. You think of graphs as really helpful when it comes to relationships. They are simply indispensable because some data just needs to be in a graph form. And there are algorithms around graph such as BFS(Breadth First Search) DFS (Depth First Search) that allow us to perform operations such as finding shortest path or traversing a graph.

> cons of graph
> Scaling is hard -> because graph can get complicated scaling is pretty hard. Lot of resources and enginnering power required. Luckily for us we need not to implement a graph on our own as we have tool such as `neo4j` that allow us to built complex structure to contain our data.
