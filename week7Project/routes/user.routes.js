const express = require('express');
const { UserModel } = require('../models/user');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');
const z = require('zod');

const JWT_SECRET = "1234qwer";
const router = express.Router();

const signupSchema = z.object({
    name: z.string().min(2,'name must be atleat 2 ch long'),
    email: z.string().email('invalid mail'),
    password: z.string().min(3,'password must me 3 long')
});

const signinSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

//sign up route 
router.post('/signup',async (req, res)=>{
    try {

        const parsed = signupSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({
                message: "Validation failed",
                errors: parsed.error.issues.map((err) => err.message)
            });
        }

        const { email ,name ,password } = parsed.data;

        if(!email || !name || !password ){
            return res.status(400).json({message:"all fields require"})
        }

        const existingUser = await UserModel.findOne({email});
        if(existingUser){
            return res.status(409).json({message:"user already exits "})
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new UserModel({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();
        const token = jwt.sign({email,
            userId: newUser._id
        },JWT_SECRET);

        return res.status(201).json({ 
            message: "Signup successful",
            user: { name, email },
            token
        });
        
    } catch (error) {
        return res.status(500).json({
            message: "sign up error",
            error: error.message
        })
    }
});

router.post('/signin',async (req,res)=>{
    try {

        const parsed = signinSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({
                message: "Validation failed",
                errors: parsed.error.issues.map((err) => err.message)
            });
        }

        const {email , password} = parsed.data;

        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(401).json({message: "invalid cred"})
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message: "invalid cred"})
        }

        const token = jwt.sign({email:user.email , userId: user._id},JWT_SECRET);

        res.cookie("token",token);

        return res.status(200).json({
            message:"succesfully signin",
            token,
            user:{
                name: user.name,
                email: user.email
            }
        });
        
    } catch (error) {
        return res.status(400).json({
            message: "signin error",
            error: error.message
        })
    }
});

router.post('/signout',async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({
            message:"signout successfully",
        })
    } catch (error) {
        return res.status(500).json({ message: "Signout error", error: error.message });
    }
})

module.exports = router;