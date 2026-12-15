let func = function(){console.log("function 1");}
let arr = []
arr.push(func)
console.log(arr)
arr[2] = function(a){console.log("func 2");}
console.log(arr)