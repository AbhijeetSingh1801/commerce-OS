const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product")
const Order = require("../models/Order")

const router = express.Router();

router.post("/", async(req,res)=>{
    try{
        const {items} = req.body || {};
        if(!Array.isArray(items) || items.length === 0){
            return res.status(400).json({error: "Items are requried"});
        }

        const orderItems = [];
        let totalInPaise = 0;

        for(const item of items){
            if(
                !item || 
                !mongoose.isValidObjectId(item.productId) || 
                !Number.isInteger(item.quantity) || 
                item.quantity < 1
            ){
                return res.status(400).json({error: "Invalid item"});
            }

            const product = await Product.findById(item.productId);
            if(!product){
                return res.status(404).json({error : "Product not found"});
            }

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                unitPriceInPaise: product.priceInPaise
            });

            totalInPaise += product.priceInPaise * item.quantity;
        }

        const order = await Order.create({
            items: orderItems,
            totalInPaise
        });

        return res.status(201).json(order);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
});



router.get("/", async(req, res)=> {
    try{
        const orders = await Order.find()
            .sort({createdAt: -1})
            .populate("items.product");
        
        return res.status(200).json(orders);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
});


router.patch("/:id/status", async(req, res)=> {
    const {id} = req.params;
    const {status} = req.body || {};

    if(!mongoose.isValidObjectId(id) ||  !["PAID", "FAILED"].includes(status)){
        return res.status(400).json({error: "Invalid ID or status"});    
    }

    try{
        const order = await Order.findOneAndUpdate(
            {_id: id, status: "PENDING"},
            {$set: {status}},
            {new: true}
        );

        if(!order){
            return res.status(409).json({
                error: "Order not found or no longer pending"
            });
        }

        return res.json(order);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
});


module.exports = router;