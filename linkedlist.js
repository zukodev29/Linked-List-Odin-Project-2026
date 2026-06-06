import {Node} from './node';

// We are importing Node class from  node.js

class LinkedList {
     constructor(value) {
    this.list = value ? new Node(value) : null;
  }
  //This code is a JavaScript class constructor used to initialize a new linked lis

  append(value) {
    if (!this.list) {
      this.list = new Node(value);
    } else {
      const tailNode = this.tail();
      tailNode.nextNode = new Node(value);
    }
  }
  //append(value) adds a new node containing value to the end of the list

  prepend(value) {
    let currentNode = this.list;
    this.list = new Node(value);
    this.list.nextNode = currentNode;
  }
 //prepend(value) adds a new node containing value to the start of the list

  size() {
    let currentNode = this.list;
    let count = 0;
    if (!currentNode) {
      return count;
    }
    do {
      currentNode = currentNode.nextNode;
      count++;
    } while (currentNode);
    return count;
  }
  //size() returns the total number of nodes in the list

  head() {
    if (!this.list) {
      return undefined;
    }
    return this.list;
  }

  tail() {
    let currentNode = this.list ? this.list : undefined;
    if (!currentNode) {
      return currentNode;
    }
    do {
      if (!currentNode.nextNode) {
        return currentNode;
      }
      currentNode = currentNode.nextNode;
    } while (currentNode !== null);
  }
  //Returns the first node (the head) of the list

  at(index) {
    let currentNode = this.list;
    if (currentNode === null || index < 0) {
      return undefined;
    }
    for (let i = 0; i < index; i++) {
      if (currentNode.nextNode === null) {
        return undefined;
      }
      currentNode = currentNode.nextNode;
    }
    return currentNode;
  }
  //at(index) returns the value of the node at the given index. If there’s no node at the given index, it should return undefined

  pop() {
    if (!this.head()) {
      return undefined;
    }
    let currentHead = this.head();
    if (!currentHead.nextNode) {
      this.list = null;
      return currentHead;
    } else {
      this.list = currentHead.nextNode;
      return currentHead;
    }
  }
  //pop() removes the head node from the list and return its value. If it’s used on an empty list, it should just return undefined.

   contains() {
    let currentNode = this.list;
    do {
        if (currentNode.value === value) {
            return true;
        }
        currentNode = currentNode.nextNode;
    } while (currentNode);
    return false;
  }
  //contains(value) returns true if the passed in value is in the list and otherwise returns false

  findIndex(value) {
    let currentNode = this.list;
    let index = 0;
    do {
        if (currentNode.value === value) {
          return index;
        }
        currentNode = currentNode.nextNode;
        index++;
    }while (currentNode);
    return -1;
  }
  /*findIndex(value) returns the index of the node containing the given value. 
  If the value can’t be found in the list, it should return -1. 
  If more than one node has a value matching the given value, it should return the index of the first node with the matching value. */

   toString() {
    let string = "";
    let currentNode = this.list;
    if (!this.list) {
      return this.list;
    }
    do {
      string += currentNode.value
        ? `( ${currentNode.value} ) -> `
        : `${currentNode.value} -> `;
      currentNode = currentNode.nextNode;
    } while (currentNode !== null);
    string += `${currentNode}`;
    return string;
  }
  /*toString() represents your LinkedList objects as strings, so you can print them out and preview them in the console. 
  If the list is empty, it should return an empty string. The format should be: ( value ) -> ( value ) -> ( value ) -> null */

  insertAt(index, ...values) {
    const length = this.size();
    if (index < 0 || index > length) {
      throw new Error("RangeError");
    }
    const valuesArr = values;
    const newList = new LinkedList();
    valuesArr.forEach((value) => {
      newList.append(value);
    });
    if (index === 0) {
      newList().nextNode = this.list;
      this.list = newList.list;
    } else {
      const currentNode = this.at(index - 1);
      const currentNodeNext = newList.list;
      newList.tail().nextNode = currentNodeNext;
    }
  }
  //insertAt(index, ...values)  inserts new nodes with the given values at the given index
  //If the method is called with an index that is out of bounds (below 0 or above the list’s size), throw a RangeError

  removeAt(index) {
    const length = this.size();
    if (index < 0 || index >= length) {
      throw new Error("RangeError");
    }
    if (length === 0) {
      return;
    }
    const prevEk = this.at(index - 1);
    if(!prevEl) {
      this.list = this.list.nextNode;
    } else {
        const deletedElementNexNodeRef = prevEl.nextNode.nextNode;
        prevEl.nextNode = deletedElementNexNodeRef;
      }
  }
  //removeAt(index) that removes the node at the given index. 
  // If the given index is out of bounds (below 0 or greater than or equal to the list’s size), throw a RangeError
}

//Exporting LinkedList class
export {LinkedList};