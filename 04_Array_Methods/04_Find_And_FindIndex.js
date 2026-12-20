//find() returns the first matching element, while findIndex() returns the index of the first matching element.

let numbers=[10,20,30,40];
let result=numbers.find(num=> num>25);
let index=numbers.findIndex(num=> num>25);
console.log(result);
console.log(index);