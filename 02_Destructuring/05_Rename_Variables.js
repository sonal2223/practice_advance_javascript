//Object destructuring allows us to rename object properties while extracting their values.

let person={
    name:"sonal",
    age:22,
};
let {name: fulname, age: personage}= person;
console.log(fulname);
console.log(personage);
