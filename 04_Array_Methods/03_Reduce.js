//The reduce() method combines all array elements into a single value.

let numbers=[10,20,30,40];
let total=numbers.reduce((sum, num) =>sum + num, 0);
console.log(total);