import express from "express";
import mongoose, { mongo } from "mongoose";

mongoose.connect('mongodb://127.0.0.1:27017/product_db').then((result) => {
    console.log('connected to database')
}).catch((err) => {
    console.log(err)
});

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
})

const User = mongoose.model('User', userSchema)
export default User