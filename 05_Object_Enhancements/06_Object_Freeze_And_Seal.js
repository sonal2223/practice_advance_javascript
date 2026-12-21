//Object.freeze() prevents adding, deleting, or modifying properties, while Object.seal() prevents adding or deleting properties but allows modifying existing values.

// Object.freeze()
let person1 = { name: "Rahul" };

Object.freeze(person1);
person1.name = "Amit";

console.log(person1.name);

// Object.seal()
let person2 = { name: "Rahul" };

Object.seal(person2);
person2.name = "Amit";

console.log(person2.name);