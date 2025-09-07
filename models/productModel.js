const mongoose = require('mongoose')

const productShema = new mongoose.Schema({
    productName:{
        type: String,
        require: true,
        unique: true
    },
    price:{
       type: Number,
       required: true
    },
  quantity: {
    type:Number,
    required: true
  },
  description:{
    type:String
  }

},{timestamps:true});
const productModel = mongoose.model('products', productShema);
module.exports = productModel;