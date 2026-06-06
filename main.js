import {LinkedList} from './linkedlist';
//Importing LindedList class from linkedlist.js

const list = new LinkedList();

// We are declaring const list to create constructor type object LinkedList constructor

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

//It loads these elements with append attribute

console.log(list.toString());

// converts a JavaScript variable named list into a string representation and prints that result to the developer console