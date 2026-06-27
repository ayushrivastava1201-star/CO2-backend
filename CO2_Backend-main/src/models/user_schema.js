const mongoose = require('mongoose');


    
const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 30
    },
    last_name: {
        type: String,
        required: false,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    
    solvedProblems: {
        type:[String]
    },
    roles: {
        type: String,
        default: 'user',
        enum: ['user','admin'] // could include 'admin', 'moderator', etc.
    },
    uid:{
        type: Number,
        required: true
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;