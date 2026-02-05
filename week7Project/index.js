const express = require('express');
const { connectDB }  = require('./config/db.js');
const userRoutes = require('./routes/user.routes.js')
// const todoRoutes = require('./routes/todo.routes.js')
const app = express();

connectDB();

app.use(express.json());
app.use('/users',userRoutes);
// app.use("/todos", todoRoutes);


app.get('/',(req,res)=>{
    res.send("This is home page to create todo login first localhost:3000/users/signup");
});

app.listen(3000,()=>{
    console.log('server is up');
});
