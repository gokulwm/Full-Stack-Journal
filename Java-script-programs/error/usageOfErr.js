function addNum(a, b)
{
    if(typeof(a) != "number" || typeof(b) != "number")
        throw new TypeError("Invalid Type for Addition" + "   "+ typeof(a) + "   " + typeof(b));
    return a + b;
}

try
{
    console.log(addNum(9, 2));
    console.log(addNum(9, 2n));//bigint should not be mixed with any other types
    console.log(addNum("gokul", 22))
}
catch(err)
{
    console.log(err.name)
    console.log(err.message)
    console.log(err.stack)
}
console.log(typeof 22n)