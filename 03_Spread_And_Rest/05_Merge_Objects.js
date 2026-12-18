//The spread operator (...) combines properties from multiple objects into one new object.

let person={
    name:"sonal"
};

let details={
    age:22,
    city:"pune"
};

let employee={
    ...person,
    ...details
};

console.log(employee);