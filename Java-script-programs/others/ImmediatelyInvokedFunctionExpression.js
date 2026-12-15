//IIFE //bith function expression and declaration are covered

(function()   //This will get invoked automaticaly
{
    console.log("From IIFE - Declaration");
})();

const value = (function()   //This will get invoked automaticaly
{
    console.log("From IIFE - Expression");
})();
