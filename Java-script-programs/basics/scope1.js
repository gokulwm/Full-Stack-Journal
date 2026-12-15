var x = 90
function show()
{
    console.log(x)
    var y = 22;
    let z = 34;
}
show()
//console.log(y, z) these are not available, since they are not within the scope

function show2()
{
    if(true)
    {
        var x1 = 22;
        let y1 = 222;
    }
    console.log(x1, y1);//x1 is visible since it is var and y1 is not visible since it is let
}
show2()