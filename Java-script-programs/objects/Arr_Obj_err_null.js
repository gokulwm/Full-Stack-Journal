const users = [

  { id: 101, name: " Ada ", scores: [10, 20, 30] },

  { id: 102, name: "", scores: [5, 0, 15] },

  { id: 103, name: null, scores: [7, 14] },

  { id: 104, /* name missing on purpose */ scores: [3, 3, 3, 3] },

  { id: 105, name: "Grace", scores: [] }

];


function normalizeName(value)
{
    if(value === null || value === undefined || (typeof(value) == "string" && value.trim() === ""))
        return "unknown";
    else
        return value.trim();
}


function averageScore(scores)
{
    if(!Array.isArray(scores))
        throw new Error("scores must be an array");
    if(scores.length == 0) return null;
    let sum = 0;
    for(let i = 0;i < scores.length;i++)
        sum += scores[i];
    let ave = Math.round((sum / scores.length) * 100) / 100; 
    return ave;
}


function  buildUserSummary(user)
{
    if(user === null)
        throw new Error("user must be an object");
    let ret = Object.assign({}, user);
    ret.id = user.id;
    ret["name"] = normalizeName(user.name);
    ret.scoreCount = (user.scores === null || !user.hasOwnProperty('scores') || !Array.isArray(user.scores)) ? 0 : user.scores.length;
    if(!user.hasOwnProperty('scores'))
        ret.avg = null;
    else
        ret.avg = averageScore(user.scores);
    return ret;
}


function summarizeUsers(userArray)
{
    if(!Array.isArray(userArray))
        throw new Error("userArray must be an array");
    //map method of array, used to tranform or apply the function to every elements in it, just give the function definition as argument with the array var as object
    return userArray.map(buildUserSummary);
}


function safeSummarizeUsers(userArray)
{
    let resData;
    try
    {
        resData = summarizeUsers(userArray);
    }
    catch(err)
    {
        return{
            ok : false, 
            error : err.message
        }
    }
    return{
        ok : true, 
        data : resData
    }
}


function getUserDisplayNameById(userArray, id)
{
    if(!Array.isArray(userArray))
        throw new Error("userArray must be an array");
    if(typeof(id) != "number")
        throw new Error("id must be a number");
    //.find method used to find the first occurence of a valkue in the array, if not found, gives out undefined
    let found = userArray.find(user => {if(user.id === id) return user});
    if(typeof(found) == "undefined")
        throw new Error("user not found");
    return normalizeName(found.name);
}

// Part C answers : 
// 1) typeof undefined = "undefined"
// 2) typeof null = "object"
// 3) Why treat "" differently than null/undefined in normalizeName (conceptually)?
//because "" represents an empty string which is of string data type, but null is object type, undefined is undefined type are other different data types. 
console.log(normalizeName(" Ada ")); // expected: "Ada"
console.log(normalizeName("   "));  // expected: "unknown"
console.log(normalizeName(null));   // expected: "unknown"
console.log(averageScore([10, 20, 30])); // expected: 20
console.log(averageScore([])); // expected: null
console.log(buildUserSummary(users[0])); // expected: {id : 101, name : "Ada", scoreCount : 3, avg : 20.00}
console.log(buildUserSummary(users[3])); // expected: {id : 104, name : "unknown", scoreCount : 4, avg : 3.00}
console.log(safeSummarizeUsers(users).ok); // expected: true
console.log(getUserDisplayNameById(users, 105));   // expected: "Grace"
console.log(safeSummarizeUsers("not an array"));   // expected: {ok: false, error: 'userArray must be an array'}