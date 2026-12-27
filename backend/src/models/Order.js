const mongoose = require("mongoose");
const { validate } = require("./Product");

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required: true
    },
    quantity: {type: Number, required: true, min:1},
    unitPriceInPaise: {type: Number, required: true, min:0}
}, {_id: false});


const orderSchema = new mongoose.Schema({
    items:{
        type:[orderItemSchema],
        required: true,
        validate: items => items.length > 0 
    }, 
    totalInPaise: {type: Number, required: true, min:0},
    status: {
        type: String,
        enum: ["PENDING", "PAID", "FAILED"],
        default: "PENDING"
    }
}, {timestamps: true});

module.exports = mongoose.model("Order", orderSchema);