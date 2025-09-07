const productModel=require('../models/productModel');

exports.addProduct=async (req,res) =>{
    try{
        const {productName,price,quantity,description,}=req.body;
       
        const productExists=await productModel.findOne({productName});
        if(productExists){
            return res.status(404).json({
                message:`${productName} already in the database, please update the quantity instead`
            })
        }
           const product=await productModel.create({
            productName,
            price,
            description,
            quantity
        });
    }catch (error){
        res.status(500).json({
            message:error.message
        })
    }
}

exports.getOneProduct = async (req, res) => {
  const { id } = req.params
  try {
    const student = await productModel.find(id)

    return res.status(200).json({
      message: 'One Product retrieved successfully',
      data: student,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Could not get Product',
      error: error.message,
    })
  }
}
exports.getAllproduct = async (req, res) => {
  try {
    const product = await productModel.findAll()

    return res.status(200).json({
      message: 'All product retrieved',
      data: product,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Could not get all product',
      error: error.message,
    })
  }
}