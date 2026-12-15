//array as objects and with some commonly used methods - push, pop
let arr1 = [];
arr1.push(22);
arr1.push("Gokul");
console.log(arr1);
console.log(arr1.pop());
console.log(arr1);
let arr2 = getArr(10, 7, arr1);
console.log(arr2);
function getArr(one, two, arr)
{
    let a = [];
    a.push(one);
    a.push(two);
    for(i = 0;i < arr.length;i++)
        a.push(arr[i]);
    return a;
}