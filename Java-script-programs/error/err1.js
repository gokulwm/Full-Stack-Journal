
//Without error handling
/*console.log(a + b); //reference error will be thrown
console.log("This line will not print");*/

//With error handling
try
{
    /*console.log(a + b);same as*/ throw new ReferenceError();
}
catch(err)
{
    console.log(err);
    console.log("Gracefully handled error");
}
console.log("As error is handled program will execute fully");