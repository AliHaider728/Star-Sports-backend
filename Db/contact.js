const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
   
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
    subject: {
        type: String,
        required: [true, "Subject is required"],
         trim: true
    },
    message: {
        type: String, // Phone hamesha String rakhein kyunki numbers '0' se start hote hain
     required: [true, "Message is required"],
        trim: true
    }
}, { timestamps: true }); 

module.exports = mongoose.model('contact', userSchema);