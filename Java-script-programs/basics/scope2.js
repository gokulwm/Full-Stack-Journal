//Difference between let, var, const
//var - in ECMA Script 5, other two are introduced in ES 6 versions

//var
console.log(Name);
var Name = "Gokul";
console.log(Name);

//the original code is
/*var Name;
console.log(Name) //undefined
var Name = "Gokul" //This updates the hoisted variable value   , but if this is let, it lies in temporal dead zone which is not accessible, before actual explicit declaration
console.log(Name) //so prints Gokul */

if(true)
{
    var naem = "OKM"
}
console.log(naem)// accessible but let is not accessible
var Name = "kkn"  //This is not possible using let and const
console.log(Name)

//const

//const hi; error
const hoi = 33;
console.log(hoi);
//hoi = 353;   //This is not possible
console.log(hoi)