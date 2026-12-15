//Object destructuring allows us to extract object properties and store them in separate variables.

let person={
    name: "sonal",
    age:22,
    city:"pune"
}
let {name, age, city}=person;
console.log(name);
console.log(age);
console.log(city);
