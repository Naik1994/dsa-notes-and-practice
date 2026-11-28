class HashTable {
  constructor(size) {
    this.data = new Array(size);
    // this.index = 0;
    // this.capacity = size;
  }

  _hash(key) {
    let hash = 0;
    for (let index = 0; index < key.length; index++) {
      hash = (hash + key.charCodeAt(index) * index) % this.data.length;
    }
    return hash;
  }

  // set(key, value) {
  //   if (this.index >= this.capacity) {
  //     throw new Error("Index out of bounds");
  //   }
  //   this.data[this.index] = [key, value];
  //   this.index++;
  // }

  // get(key) {
  //   console.log("this.data.length -> ", this.data.length);
  //   for (let index = 0; index < this.data.length; index++) {
  //     if (this.data[index] && this.data[index][0] === key) {
  //       return this.data[index][1];
  //     }
  //   }
  // }

  set(key, value) {
    let address = this._hash(key);
    if (!this.data[address]) {
      this.data[address] = [];
    }
    this.data[address].push([key, value]);
    return this.data;
  }

  get(key) {
    let address = this._hash(key);
    let result = this.data[address];
    if (result) {
      for (let index = 0; index < result.length; index++) {
        if (result[index][0] === key) {
          return result[index][1];
        }
      }
    }
  }

  keys() {
    let keys = [];
    for (let index = 0; index < this.data.length; index++) {
      if (this.data[index]) {
        for (let j = 0; j < this.data[index].length; j++) {
          keys.push(this.data[index][j][0]);
        }
        // keys.push(this.data[index][0][0]);
      }
    }
    return keys;
  }
}

let myHashTable = new HashTable(2);
console.log("myHashTable -> ", myHashTable._hash("HariSh"));
myHashTable.set("grapes", 10000);
console.log("myHashTable -> ", JSON.stringify(myHashTable));
myHashTable.set("banana", 10);
myHashTable.set("jack", 1);
console.log("myHashTable -> ", JSON.stringify(myHashTable));
console.log("myHashTable -> ", myHashTable.get("grapes"));
console.log("myHashTable -> ", myHashTable.get("banana"));
console.log("myHashTable -> ", myHashTable.get("banana1"));
console.log("myHashTable -> ", myHashTable.keys());
