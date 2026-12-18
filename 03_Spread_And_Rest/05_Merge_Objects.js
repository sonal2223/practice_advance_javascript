//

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