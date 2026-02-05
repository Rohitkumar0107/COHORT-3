const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    title: String,
    done: Boolean,
    userId: mongoose.Schema.Types.ObjectId,
},{
    timestamps: true
});

const TodoModel = mongoose.model('todos',TodoSchema);

module.exports = {
    TodoModel
}