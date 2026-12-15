function div(a, b)
{
    if(b == 0)
        throw new Error("Division by Zero is not possible")
}
try
{
    console.log(div(4, 2));
    console.log(div(100, 0))
}
catch(err)
{
    console.log(err.name);
    console.log(err.message);
    console.log(err.stack);
}