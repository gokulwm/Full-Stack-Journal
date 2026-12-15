let arr = []
let Student = 
{
    //Student:function(){},
    name:"Gokul", 
    id:504,
    clg:"CT"
}
arr.push(Student);
arr.push(Student);
arr.push(Student);
console.log(arr)
arr[1].name = "Hari";
arr[2].name = "emc";
arr[1].id = 3502;
arr[2].id = 3004
console.log(arr)
for(i = 0;i < 3;i++)
console.log(arr.pop())
//two ways to overcome the creation of reference here.
//using assign(if yor object doent have nested objects)

arr[0] = Object.assign({}, Student);
arr[1] = Object.assign({}, Student);
arr[2] = Object.assign({}, Student);
arr[0].name= "Gopi";
arr[2].name = "Rahul"
console.log(arr);// corretly works


for(i = 0;i < 3;i++)
console.log(arr.pop())

//2nd way, for deep copy and also with nested objects, use structureClone(obj) but shouldnt have functions

arr.push(structuredClone(Student));
arr.push(structuredClone(Student));
arr.push(structuredClone(Student));
arr[0].name= "Gopi";
arr[2].name = "Rahul"
console.log(arr);// corretly works

function ave(stu)
{
    let ans = 0;
    for(i = 0;i ,i < stu.length;i++)
        ans += stu[i].grade;
    ans = ans / stu.length;
    return ans
}

//Inventory system
function createObj(name, price, quantity)
{
    return {name, price, quantity};
}
function calcTot(arr)
{
    let ans = 0;
    for(i = 0;i < arr.length;i++)
        ans += (arr[i].price * arr[i].quantity);
    return ans;
}
let n = 3;
let arr1 = []
arr1.push(createObj("Laptop", 40000, 50))
arr1.push(createObj("Phone", 30000, 100))
arr1.push(createObj("Tablet", 20000, 200))
let totalValue = calcTot(arr1);
console.log(totalValue);