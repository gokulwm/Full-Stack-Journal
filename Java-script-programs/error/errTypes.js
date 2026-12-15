try
{
    console.log(username);
}
catch(err)//any name can be given
{
    console.log(err);
    console.log("reference error");
}
try
{
    //var a "hi"// this is strictly cant be caught by try catch, since it is the machines inert syntax, should be perfect while writing
}
catch(err)
{
    console.log(err)
    console.log("Syntax error")
}

try
{
    "Gokul".pop();//pop() used for array, though string has array characteristics, it cant be used to strings
}
catch(err)
{
    console.log(err);
    console.log("Type mismatch error");
}

//range error
console.log((9).toString(2), typeof (9).toString(2));//converts into that number and provides its string form
//its range is upto 2 - 36 only
try
{
    console.log((10).toString(1))
}
catch(err)
{
    console.log(err);
    try
    {
        console.log((100).toString(37));
    }
    catch(err)
    {
        console.log(err);
    }
}

