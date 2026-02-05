const express = require('express');
const { UserModel , TodoModel } = require("./db"); 
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { z } = require('zod');

const JWT_scret = "rohit12345";

mongoose.connect("mongodb+srv://rohit:UkjKDcYZIe8EdBw2@cluster0.a3fofjb.mongodb.net/todo_database")
// mongodb+srv://rohit:UkjKDcYZIe8EdBw2@cluster0.a3fofjb.mongodb.net/
const app = express();

app.use(express.json());

app.post("/signup",async (req,res)=>{
    try{

        const requiredBody = z.object({
            email: z.string().min(3).max(100).email(),
            username: z.string().min(3).max(100),
            password: z.string().min(3).max(30)
        })

        // const parsedData = requiredBody.parse(req.body);
        const parsedWithSuccess = requiredBody.safeParse(req.body);

        if(!parsedWithSuccess.success){
            res.json({
                message:"Incorrect format",
                error: parsedWithSuccess.error
            })
            return
        }

        const username = req.body.username;
        const email = req.body.email;
        const password = req.body.password;

        const hashedPassword = await bcrypt.hash(password,3);

        await UserModel.create({
            username,
            password: hashedPassword,
            email
        })

        res.json({
            message:"you are sign up"
        })

    }catch(err){
        res.status(500).json({
            message:"error in signup",
            error: err.message
        })
    }

});

app.post("/signin",async (req,res)=>{
    try{
        const email = req.body.email;
        const password = req.body.password;

        const user = await UserModel.findOne({
            email
        })

        if(!user){
            res.status(403).json({
                message:"user not exit"
            })
            return;
        }

        const passwodMatch = await bcrypt.compare(password, user.password);
        
        // console.log(user);

        if(passwodMatch){
            const token = jwt.sign({
                id: user._id.toString()
            },JWT_scret);
            res.json({
                token: token
            });
        }else{
            res.status(403).json({
                message:"incorrect email OR password"
            })
        }

    }catch(err){
        res.status(500).json({
            message:"error in signin",
            error: err.message
        })
    }

})

app.post("/todo", auth ,async (req,res)=>{
    
    try{
        const title = req.body.title;
        const description = req.body.description;
        const userId = req.userId;

        await TodoModel.create({
            title,
            description,
            userId 
        });

        res.json({
            userId
        })
    
    }catch(err){
        res.status(500).json({
            message:"error in post todo",
            error : err.message
        })
    }


})

app.get("/todos", auth ,async (req,res)=>{
    try{
        const userId = req.userId;
        const todos = await TodoModel.find({
            userId
        })

        res.json({
            todos
        })
    }catch(err){
        res.status(500).json({
            message:"error in getting todo",
            error : err.message
        })
    }

})

function auth(req,res,next){
    const token = req.headers.token;

    const decodedData = jwt.verify(token,JWT_scret);

    if(decodedData){
        req.userId = decodedData.id;
        next();
    }else{
        res.status(403).json({
            message:"incorrect email OR password"
        })
    }
}

app.get('/',(req,res)=>{
    res.send("running in web");
})

app.listen(3000,()=>{
    console.log("server is runnning");
})