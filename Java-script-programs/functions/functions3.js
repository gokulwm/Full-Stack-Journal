//different ways of declaring a function

//function declaration
//function overriding and the call calls to latest version no matter where the call is present
function greet(){console.log("hi")}
greet()
function greet(){console.log("Bye")};//redeclaration of function is possible
greet() //argumnets may or may not be given

//function expression
let add = function addNum(x, y){return x+y}
console.log(add.name, typeof add);//if function is anonymous, name will be same as the variable name
let add2 = add;
console.log(add2(9, 10));
//console.log(addNum(10, 20))  gives out error at runtime
add2 = function addNum(x, y){return x-y}//redeclaration of function is not possible, it gives the original version of the funnction
console.log(add(10, 9))

//Arrow functions
const fde = (x, y)=>x+y
console.log(fde(10, 50));
console.log(fde.prototype)//it doesnt have prototype property
//let v = new fde(12, 34);//cant be used as constructor
let v = new add2(90, 100);
//no arguments object in arrow functions
function gh(){console.log(arguments, arguments[0], arguments.length)}
gh()
gh(12, 23, 45)
let hh = ()=>console.log(arguments)
hh()
hh(10, 20, 30)//you can see that the arguments taken by arrow functions are not its own but the one contained with the higher function in nesting
//as the all js program is enclosed within a outer function, it takes its argument which are, export, require, , __filename, __dirname