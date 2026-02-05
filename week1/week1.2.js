// Dynamical typed  -> can change type
{
var a = 10;
a = "rohit";

// console.log(a);
}

// single threaded -> one task at a time (it can use 1 cpu at a time)

// Garbage Collected -> automatically collect (MM)

// SYNTAX OF JS

{
// 1. Variables 
    let firstName = "Rohit";  // braces scope 
    const age  = 20;          // constant
    var lastName = "kumar";   //function scope 
    // age = 21;
}
// console.log(firstName);

{
// 2. Data types
    let number = 12;
    let string  = "rohit";
    let bool = true ;
    let arr = [1,2,3];
}

{
// 3. Operators
    let sum  = 10 + 5; //arithmetic
    let isEqual = (10 === "10"); // comparison
    // console.log(isEqual);
    let isTrue = (true && false); // logical
}

{
// 4. Function
    function greet(name) {
        return "hello " + name ;
    }

    let ans = greet("rohit");
    // console.log(ans);

    const sum  = (a,b) => {
        return a+b;
    }
    
    // console.log(sum(2,3));


}

{
// 5. if-else
    let age = 21;
    if(age >= 18){
        // console.log("you can vote");
    }   
    else{
        // console.log("cannot vote")
    }
    
}

{
//6. loops 
    for(let i = 1;i<=10;i++){
        // console.log(i);
    }

    let i = 10;
    while(i<=20){
        // console.log(i);
        i++;
    }

}

{
// Objects
    let user = {
        firstName : "rohit",
        lastName : "kumar",
        age : 21
    }

    // console.log(user.firstName);

}

{
// array
    let arr = [10,20,30,40];
    let totalLength = arr.length;
    // console.log(totalLength)

}

{
    // array of objects
    let arr = [{
        name: "rohit",
        age :20
    },
    {

    }
]

}

// create a function that takes an array of objects as input,and return
// the users whose age > 18 and are male