// Defines a blueprint for creating node objects
class Node {
    //A special initialization method that runs automatically when you instantiate a new node via the new keyword
    constructor(value) {
        this.value = value ? value : null;
        //Uses a ternary operator to assign the node's data. If a truthy value is passed, it stores it; otherwise, it defaults to null
        this.nextNode = null;
       // Initializes the pointer to the next node as null. This indicates that the node is not yet linked to any other part of a list
    }
}
export {Node};
//We are exporting class Node