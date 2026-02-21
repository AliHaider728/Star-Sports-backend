const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // Iska naam 'name' rakhein agar frontend se 'name' bhej rahe hain
    // Ya phir frontend par mapping sahi karein (Neeche dekhein)
    fullName: {
        type: String,
        required: [true, "Full name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true, // Ek email se do account nahi banenge
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"]
    },
    phone: {
        type: String, // Phone hamesha String rakhein kyunki numbers '0' se start hote hain
        required: [true, "Phone number is required"]
    },
    age: {
        type: Number,
        min: [1, "Age must be positive"],
        max: [120, "Age is invalid"]
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other', '']
    }
}, { timestamps: true }); 


module.exports = mongoose.model('register', userSchema);



