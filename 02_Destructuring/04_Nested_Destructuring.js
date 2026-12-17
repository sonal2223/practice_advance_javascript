//Nested destructuring allows us to extract values from nested arrays or objects easily.

let student={
    name:"sonal",
    address:{
        city:"pune",
        country:"India"
    }
};
let {
    name,
    address:{city, country}
}= student;

console.log(name);
console.log(city);
console.log(country);