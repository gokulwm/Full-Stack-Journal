let table = {}
console.log(table)
table.first = 101
table.second = 102
table.third = 103;
console.log(table);

//if there is same key, the latesly assigned is take, but same key is present no issue
let table2 = {
    23:"gokul",//this is not taken
    1:"gokul", 
    23:"kesaven",//this will be taken
    "gokul" : "gokuul", //this is not string, but property with proper variable name
    gokul:123
}

//any property other than proper variable name is coerected as string so all here are string
console.log(table2)
//table2.23 = "Gopi"; this cant be done because, js object prop should always be a variable name never starting with " or numbers"
//instead do bracket notation
table2["23"] = "Gopi"
console.log(table2)
console.log(table2.gokul)//here "gokul" is considered as correct variable name and it is considered as same gokul property
//Both "gokul" and gokul are same