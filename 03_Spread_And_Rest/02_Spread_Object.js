//The spread operator (...) expands the properties of an object into another object.

let person={
    name:"sonal",
    age: 22
};
let newPerson={
    ...person, 
    city:"mumbai"
};
console.log(newPerson);