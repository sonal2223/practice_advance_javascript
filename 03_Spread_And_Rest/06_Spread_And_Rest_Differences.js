//Spread (...) expands elements, while Rest (...) collects multiple elements into an array.

//spread operator
let numbers=[10,20,30];
let copy=[...numbers];

console.log(numbers);

//Rest operator
function add(...values){
    console.log(values);
}
add(30,40,50,60);