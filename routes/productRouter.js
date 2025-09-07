const express =require('express');

const {
    addProduct,
    getOneProduct,
    getAllproduct
}=require('../controllers/productController');

const router=express.Router();

router.post('./product',addProduct);
router.get('./product/:id',getOneProduct);
router.get('./product',getAllproduct);

module.exports=router
