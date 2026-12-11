const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();

let app = express()
app.use(express.json())



const mongoose = require('mongoose')
let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Atleast 3 char needed in name"]
    },
    age: {
        type: Number,
        required: [true, "Age is required"]

    },
    email: {
        type: String,
        unique: [true, "Email already registered"],
        required: [true, "Please enter email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        
    },
    height: {
        type: Number,
        required: [true, "Enter your height"],
    },
    weight: {
        type: Number,
        required: [true, "Enter your weight"],
    },
    roles: {
        type: String,
        required: [true, "Role Field is mandatory"],
        enum: ["user", "admin"]
    }
}, { timestamps: true });

let userModel = mongoose.model("Users", userSchema);


app.post("/register",(req,res)=>{
    let body = req.body;
    userModel.create(body)
    .then(()=>console.log("User registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})

module.exports = userModel;






mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas database connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})
