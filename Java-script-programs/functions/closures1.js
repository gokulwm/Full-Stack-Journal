function outer()
{
    let name = "Gokul"
    function inner()
    {
        console.log(name);//this is available because of closure creation
    }
    inner();
}
outer();

function outAdder()
{
    let count = 0;
    return function()
    {
        count++;
        return count;
    }
}
let inAdder = outAdder();
console.log(inAdder());
console.log(inAdder());
console.log(inAdder());
console.log(inAdder());//this is also closure, the count variable and the anonymous returned function lies in thwe same scope, so they are mutually accessible

//Another example of closures
function add(x)
{
    return function(y){return x+y};
}
const add5 = add(5);
const add10 = add(10);
console.log(add5(2), add10(5));