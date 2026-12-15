//Enhanced object literals allow us to create objects using shorter property and method syntax.

let name="sonal";
let age=22;

let person={name, age,
    greet(){
        console.log("Hello " + this.name);      
    }
};
console.log(person);
person.greet();
