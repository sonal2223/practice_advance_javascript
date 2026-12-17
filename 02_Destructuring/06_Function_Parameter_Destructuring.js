//Function parameter destructuring allows us to extract object properties directly inside function parameters.

function display({name, age}){
    console.log(name);
    console.log(age);
}
let person={
    name:"sonal",
    age:22

}
display(person);