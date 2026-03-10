import express from "express";
import mongoose, { mongo } from "mongoose";
const app = express()

mongoose.connect('mongodb://127.0.0.1:27017/product_db').then((result) => {
    console.log('connected to database')
}).catch((err) => {
    console.log(err)
});

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
}, { timestamps: true })
const Product = mongoose.model('Product', productSchema)

export default Product