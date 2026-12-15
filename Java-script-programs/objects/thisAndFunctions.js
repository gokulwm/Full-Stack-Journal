const obj = {
    name:"Gokul",
    greet(){//shorthand method generation
        console.log(this.name);
    }
}

obj.greet();
  const obj2 = {
    name:"Kishore", 
    greet : ()=>{console.log(this.name)}
  }
obj2.greet();//prints undefined since lambda function doesn't embed this