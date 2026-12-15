//Creation of objects in javaScript
let table = 
{
    colour : "Brown",
    legs : 4,
    material : "Wood"
}
console.log(table);

//Other way using object literal notation
let table2={}
table2.colour = "White";
table2.legs = 4;
table2.isWood = true;
console.log(table2)

//updating objets
table.gift = true;
table.colour = "Black"
console.log(table)

//bracket notation
let drone = {}
drone['speed per km'] = 10;//as these contains space, these keys are string, not actually variable name
drone["name"] = "Gokul";
drone["max Altitude"] = 100
console.log(drone);
let arrKey = ['speed per km', "name", "max Altitude"]
for(i = 0;i < 3;i++)
    console.log(drone[arrKey[i]]);
drone["2026"] = 22;
console.log(drone);
drone.isGift = true;
drone.test;//created but not assigned a value, so not shown
console.log(drone)