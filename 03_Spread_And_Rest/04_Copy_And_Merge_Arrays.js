//The spread operator (...) is used to copy an array and merge multiple arrays into one new array.

let arr1=[10,20,30];
let arr2=[40,50];

let copy=[...arr1];
let merge=[...arr1,...arr2];

console.log(copy);
console.log(merge);