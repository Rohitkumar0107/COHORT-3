const { Router } = require('express');
const adminRouter = Router();
const { adminModel, courseModel } = require('../db');
const { z } = require('zod');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { adminMiddleware } = require('../middleware/admin');
const { JWT_ADMIN_PASSWORD } = require('../config');
// bcrypt , zod , jwt

adminRouter.post('/signup',async (req,res)=>{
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
    
            const existingUser = await adminModel.findOne({ email });
            if (existingUser) {
                return res.status(409).json({
                    message: "User already exists"
                });
            }
    
            const hashedPassword = await bcrypt.hash(password, 10);
    
            await adminModel.create({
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

adminRouter.post('/signin',async (req,res)=>{

    try {

        const { email , password } = req.body;

        const admin = await adminModel.findOne({
            email
        });

        if(!admin){
            res.status(403).json({
                message:"Incorrect credentails"
            })
        }

        const passwordMatch = await bcrypt.compare(password,admin.password)

        if(passwordMatch){
            const token = jwt.sign({
                id: admin._id
            },JWT_ADMIN_PASSWORD);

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
            message: "Signin failed"
        });
    }

});

adminRouter.post('/course', adminMiddleware, async (req,res)=>{
    
    try {
        const adminId = req.userId;

        // img upload
        const { title, description , imageUrl, price } = req.body;

        const course = await courseModel.create({
            title, description , imageUrl, price , createrId: adminId
        })

        res.status(200).json({
            message: "Course created",
            courseId: course._id
        })
    } catch (error) {
        console.error(err);
        res.status(500).json({
            message: "post course failed"
        });
    }

});

adminRouter.put('/course', adminMiddleware ,async (req,res)=>{
    try {
        
        const adminId = req.userId;

        const { title, description , imageUrl, price ,courseId } = req.body;

        const course = await courseModel.updateOne({
            _id: courseId,
            creatorId: adminId
        },{
            title: title,
            description:description,
            imageUrl:imageUrl,
            price:price
        })

        res.json({
            message:"course updated",
            courseId: course._id
        })
        
    } catch (error) {
        console.error(err);
        res.status(500).json({
            message: "edit course failed"
        });
    }
});

adminRouter.get('/course/bulk', adminMiddleware ,async (req,res)=>{
    try {
        const adminId = req.userId;

        const courses = await courseModel.find({
            creatorId: adminId
        })

        res.json({
            courses,
        })
        
    } catch (error) {
        console.error(err);
        res.status(500).json({
            message: "get courses failed"
        });
    }
});

module.exports = {
    adminRouter
}