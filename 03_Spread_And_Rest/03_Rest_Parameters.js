//The rest parameter (...) collects multiple function arguments into a single array.

function add(...numbers){
    let total=numbers.reduce((sum, num) => sum + num, 0)
    console.log(total);
}
add(10,20,30,40);