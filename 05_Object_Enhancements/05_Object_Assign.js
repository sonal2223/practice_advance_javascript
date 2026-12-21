//Object.assign() copies properties from one or more source objects into a target object.

let person={
    name:"sonal"
}
let details={
    age:22,
    city:"pune"
}
let result=Object.assign({},person,details);

console.log(result);