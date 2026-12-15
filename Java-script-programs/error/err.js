//Properties of error object

try
{
    console.log(i);
}
catch(err)
{
    console.log(err.name);
    console.log(err.message);
    console.log(err.stack); // this is generally printed if console.log(err) is given
}
console.log(new Error().name);
console.log(new Error("customised error which is detaailedly explained in next file").message);
console.log(new Error().stack);
let e = new Error();//Any type of error can be used in this way without try, catch