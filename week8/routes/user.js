const { Router } = require('express');
const { userModel, purchaseModel, courseModel } = require('../db');
const { z } = require('zod');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const { JWT_USER_PASSWORD } = require('../config'); 
const { userMiddleware } = require('../middleware/user');

const userRouter = Router();

userRouter.post('/signup', async (req, res) => {
    try {
        const requiredBody = z.object({
            email: z.string().email("must be valid email"),
            password: z.string().min(6).max(20),
            firstName: z.string().min(3).max(10),
            lastName: z.string().min(2).max(10)
        });

        const parsedWithSuccess = requiredBody.safeParse(req.body);
        if (!parsedWithSuccess.success) {
            return res.status(400).json({
                message: "Invalid input",
                error: parsedWithSuccess.error,
            });
        }

        const { email, password, firstName, lastName } = parsedWithSuccess.data;

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await userModel.create({
            email,
            password: hashedPassword,
            firstName,
            lastName
        });

        res.status(201).json({
            message: "Signup successful"
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Signup failed"
        });
    }
});

userRouter.post('/signin',async (req,res)=>{
    
    try {

        const { email , password } = req.body;

        const user = await userModel.findOne({
            email
        });

        if(!user){
            res.status(403).json({
                message:"Incorrect credentails"
            })
        }

        const passwordMatch = await bcrypt.compare(password,user.password)

        if(passwordMatch){
            const token = jwt.sign({
                id: user._id
            },JWT_USER_PASSWORD);

            //cookie logic

            res.json({
                token: token
            })
        }else{
            res.status(403).json({
                message:"Incorrect credentails"
            })
        }
        
    } catch (error) {
        console.error(err);
        res.status(500).json({
            message: "Signup failed"
        });
    }
    
});

userRouter.get('/purchases', userMiddleware , async (req,res)=>{

    try {
        const userId = req.userId;

        const purchases = await purchaseModel.find({
            userId : userId
        })

        let purchasedCourseIds = [];

        for(let i = 0;i<purchases.length;i++){
            purchasedCourseIds.push(purchases[i].courseId);
        }

         const courseData = await courseModel.find({
            _id: { $in: purchasedCourseIds }
        })

        // const courseData = await courseModel.find({
        //     _id: { $in: purchases.map(x => x.courseId)}
        // })

        res.json({
            purchases,
            courseData
        })
    } catch (error) {
        console.error(err);
        res.status(500).json({
            message: "get purschase courses failed"
        });
    }
    
});

module.exports = {
    userRouter
}