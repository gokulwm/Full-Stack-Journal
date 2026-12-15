function add(a, b)
{
    return a+b;
}
console.log(add(60))//when writing less no of arguments are passed, the function returns NaN

console.log(add.name);
console.log(add.length);
console.log(add.toString())//converts the whole function to string
//console.log(yie.toString()) error
console.log(add.hasOwnProperty("Call"));//gives whether the given string name argument is actually a property of the object(here false)
console.log(add)
add.description = "Adds two variables no matter of its type in JS"
console.log(add)
console.log(add.toString())