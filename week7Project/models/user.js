const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {type: String , unique: true},
    name: String,
    password: String
});

const UserModel = mongoose.model('users',userSchema);

module.exports = {
    UserModel
}