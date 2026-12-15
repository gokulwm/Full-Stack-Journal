let arr = [2, 3, "Gokul"];
console.log(arr);
//Array is of type object
console.log(typeof arr);
//you can access an element beyond the length of the array and the elements between the lastly defined element and the new last element are undefined, 
//but space allocated
arr[6] = 90;
console.log(arr);
console.log(arr[3]);
console.log(arr.length);

let arr2 = [90, 22]
get(arr2)//works weel though its definition is not yet known for in this line of code, because of function hoisting takes place earlier
function get(a)
{
    console.log(a[0]);
    a[0] = 'k'  //arrays are reference type and modification will result in modification in the original
}
console.log(arr2)
console.log(new Array(9))
arr2.length = 20;
//array in js is dynamic
console.log(arr2);