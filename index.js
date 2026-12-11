const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();

let app = express()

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