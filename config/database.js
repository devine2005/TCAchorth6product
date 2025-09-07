const mongoose = require ('mongoose')
require('dotenv').config()

const DB = process.env.MONGODB_URI

mongoose.connect(DB)
.then (()=>{
    console.log('database connected sucessfully');
    })
.catch ((e)=>{
        console.log('error connecting to database',e.message);  
    })