//Default values in destructuring provide fallback values when an array or object value is undefined.

function greet(name ="sonal"){
    console.log("hello "+name);
}
greet();
greet("neha");