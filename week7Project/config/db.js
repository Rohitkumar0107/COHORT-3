const mongoose = require('mongoose')

 const connectDB = async () => {
    try {

        await mongoose.connect('mongodb+srv://rohit:rohit@todo.kouorev.mongodb.net/?appName=todo');
        console.log("connect to DB")
        
    } catch (error) {
        console.error("failed to connect DB");
        process.exit(1);
    }
};

module.exports = {
    connectDB
}