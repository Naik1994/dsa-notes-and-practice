class Graph {
  constructor() {
    this.numberOfVertex = 0;
    this.adjacentList = {};
  }

  addVertex(node) {
    if (!this.adjacentList[node]) {
      this.adjacentList[node] = [];
      this.numberOfVertex++;
    }
  }

  addEdge(node1, node2) {
    // undirected graph
    if (this.adjacentList[node1] && this.adjacentList[node2]) {
      this.adjacentList[node1].push(node2);
      this.adjacentList[node2].push(node1);
    }
  }
}

const myGraph = new Graph();
myGraph.addVertex("0");
myGraph.addVertex("1");
myGraph.addVertex("2");
myGraph.addVertex("3");
myGraph.addVertex("4");
myGraph.addVertex("5");
myGraph.addVertex("6");
myGraph.addEdge("0", "1");
myGraph.addEdge("0", "2");
myGraph.addEdge("5", "6");
myGraph.addEdge("5", "4");
myGraph.addEdge("3", "4");
myGraph.addEdge("2", "4");
myGraph.addEdge("3", "1");
myGraph.addEdge("2", "1");
console.log(myGraph);
