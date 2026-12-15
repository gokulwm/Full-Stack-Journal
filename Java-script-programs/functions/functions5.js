//return statement in js

function add(x, y)
{
    
}
console.log(add())//return undefined

function get()
{
    return
    {
        name:"Gokul"// this is unreachable code since ASI is added in the return statement to avoid this the { must be placed right after the return to return this object
    }
}
console.log(get())

//returning function
function outer()
{
    return function inner()
    {
        return "From inner";
    };
}
console.log(outer()());
let fn = outer();
console.log(fn(), outer())