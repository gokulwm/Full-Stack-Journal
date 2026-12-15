//Defensive programming approach

//The length of the word parameter cannot be less than 2.
//The length of the match parameter must be 1.
//The type of both the word and the match parameters must be string.

function letterFinder(word, match) 
{
    if(typeof(word) != "string" || typeof(match) != "string")
            throw new Error("Invalid Input Types");
        if(word.length < 2)
            throw new Error("Invalid word Length");
        if(match.length != 1)
            throw new Error("Invalid match Length");
    for(var i = 0; i < word.length; i++) 
    {
        if(word[i] == match) 
        {
            //if the current character at position i in the word is equal to the match
            console.log('Found the', match, 'at', i)
        }
        else 
        {
            console.log('---No match found at', i)
        }
    }
}
try
{
    letterFinder("Gokul", "G");
    letterFinder([1, "jnkj"], 9)
}
catch(err)
{
    console.log(err.name);
    console.log(err.message);
    console.log(err.stack);
}
