const express = require("express")
const jwt = require("jsonwebtoken"); 

const app = express(); 
app.use(express.json());

const jwt_secret = "12345"

const users = [];



app.post("/signup",(req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    if(users.find(u => u.username === username)){
        res.json({
            message:"u are already login"
        })
        return
    }

    users.push({
        username: username,
        password: password
    })

    res.json({
        message:"u are sign in"
    })
    
})

app.post("/signin",(req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    let foundUser  = null;

    for(let i = 0;i<users.length;i++){
        if(users[i].username === username && users[i].password === password){
            foundUser = users[i];
        }
    }

    if(!foundUser){
        res.json({
            message:"invalid "
        })
    }

    else{
        const token  = jwt.sign({
            username:"raman"
        },jwt_secret);

        res.header("jwt",token);

        res.json({
            token: token
        })
    }

})

function authPerson(req,res,next){
    const token = req.headers.token;
    const decodedData = jwt.verify(token,jwt_secret);

    if(decodedData.username){
        req.username = decodedData.username;
        next()
    }else{
        res.json({
            message:"you are not logged in"
        })
    }

}

app.get("/me",authPerson ,function(res,req){ 

    let foundUser = null;
                            
    for(let i = 0;i<users.length;i++){
        if(users[i].username === req.username){
            foundUser = users[i]
        }
    }

    res.json({
        username: foundUser.username,
        password: foundUser.password
    })

})

app.listen(3000,function(){
    console.log("listening at 3000");
});