/*let Student =           //you dont need this to create object, if you have constructor of Student
{
    //Student:function(){},
    name:"Gokul", 
    id:504,
    clg:"CT"
}*/
function Student(name, id, clg)
{
    this.name = name;
    this.id = id;
    this.clg = clg;
}
let s1 = new Student("Gokul", 101, "MIT");
console.log(s1);
let s2 = new Student("hari", 102, "MIT")
console.log(s2)
//const myNotification = new Notification("Hello!");