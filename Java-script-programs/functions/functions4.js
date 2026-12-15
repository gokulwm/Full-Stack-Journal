//function parameters, arguments

//testing function arguments with different data types
function add(x, y)
{
    console.log(arguments)
    return x+y;
}
let arr = [1, 2, 3]

console.log(typeof add(arr, 40), add(arr, 40))
//console.log(arr)

//function calling  with less and more parameters
console.log(add(9), add(2, 3, 4))//here note that it doesnt follow a sequential order, instead the calling occurs first and then its returned value are printed

//Default Arguments
function add1(x = 0, y)//good to place default arguments towards left
{
    return x+y;
}
console.log(add(9))

//Rest Argumenst
let addNum = (...nums)=>(nums.reduce((t, n)=>t+n, 0))//can be used with array methods and in arrow functions also
console.log(addNum(10, 20, 30, 40));

//testing
function mix(a, b = 10, ...rest) {
    console.log(a, b, rest);
}
mix(1);//output will be 1, 10, []
mix(1, 2);//output will be 1, 2, []
mix(1, 2, 3, 4, 5); //output will be 1, 2, [3, 4, 5]