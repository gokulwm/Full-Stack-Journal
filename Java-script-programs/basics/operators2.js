//arithmetic operators(+, -, *, /, **), logical operators(&&, ||, !), relational operators(>, <, <=, >=, ==, ===, !=, !==), bitwise operators(&, |, ^, ~), assignment operators(=, +=, -=, *=, /=, **=, >>=, >>>=, <<=, &=, |=, ^=), ternary operators(? :), shift operators(>>, >>>, <<), incremet(++, --), typeof, instanceof
// ?? - nullish coalescing operator is an binary operator that returns right side operator if left siode value is null, else returns left side value
console.log(0 || "default")
console.log(0 ?? "default")
let arr = [1, 2, 3]
console.log(3 in  arr)
//console.log(4 notIn arr)
let x = 90
x &&= 0
console.log(x)
x ||= 100
console.log(x)
x = null
x ??= "hi"
console.log(x)
x = null
x ??= undefined
console.log(x)
console.log(null == undefined)
console.log(null === undefined)
