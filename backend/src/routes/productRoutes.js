const express = require("express");
const Product = require("../models/Product");



const router = express.Router();

router.post("/", async(req, res)=> {
    try{
        const {name, priceInPaise, stock} = req.body;
        const product =  await Product.create({
            name, 
            priceInPaise,
            stock
        });

        return res.status(201).json(product);
    }catch(err){
        return res.status(400).json({error: err.message});
    }
});



router.get("/", async(req, res)=>{
    try{
        const products = await Product.find();
        console.log(products);
        return res.status(200).json(products);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
})

module.exports =  router;