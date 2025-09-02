const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullName: {
        firstName:{
            type: String,
            required: true,
            trim:true
        },
        lastName:{
            type: String,
            required: true,
            trim:true
        }
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String
    }
}, { timestamps: true })

module.exports = mongoose.model('user', userSchema)