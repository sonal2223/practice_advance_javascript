//some() checks if at least one element matches a condition, while every() checks if all elements match the condition.

let numbers=[10,20,30,40];
let result1 =numbers.some(num=> num > 20);
let result2= numbers.every(num=> num >5);
console.log(result1);
console.log(result2);