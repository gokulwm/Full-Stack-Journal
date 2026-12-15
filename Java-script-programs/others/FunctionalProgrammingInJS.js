
//Example of composition and recursion
const range = (a, b)=>(a > b) ? [] : ([a, ...range(a+1, b)]); //i think as it is empty it is not considered in adding as output with the array
console.log(range(1, 5));//output expected is [1, 2, 3, 4, 5, []] if it is ([a, range(a+1, b)]) spreading would not happen, as rest operator(...) is used it spread and if it sees empty array it cant spread and we get the output without []