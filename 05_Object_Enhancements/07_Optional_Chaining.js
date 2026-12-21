//Optional chaining (?.) safely accesses object properties without causing an error if a property is null or undefined.

let person={
    name:"sonal",
    address:{
        city:"pune"
    }
};
console.log(person.address?.city);
console.log(person.contact?.phone);