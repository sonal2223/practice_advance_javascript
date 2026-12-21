//Method shorthand allows us to define functions inside objects without using the function keyword.

let person={
    name:"sonal",

    greet(){
        console.log("Hello " + this.name);        
    }
};
person.greet();