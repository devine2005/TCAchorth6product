const express = require ('express');
require('./config/database');

const PORT=9090;

const productRouter=require ('./routes/productRouter');

const app = express ();

app.use(express.json());
app.use(productRouter);

app.listen(9090, ()=>{
    console.log (`server is running on port: ${PORT}`);
})