//flat() converts nested arrays into a single array, while flatMap() maps elements and flattens the result by one level.

let numbers=[1,2,[3,4]];
let result=numbers.flat();
console.log(result);
let result1=[1,2,3].flatMap(num=>[num, num * 2]);
console.log(result1);