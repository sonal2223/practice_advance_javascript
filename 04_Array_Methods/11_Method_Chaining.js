//Method chaining allows us to use multiple array methods one after another on the same array.

let numbers=[10,20,30,40];
let result=numbers.filter(num=> num > 20).map(num=> num * 2);
console.log(result);