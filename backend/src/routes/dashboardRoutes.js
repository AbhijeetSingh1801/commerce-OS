const express = require("express");
const Order = require("../models/Order");
const { $where } = require("../models/Product");

const router = express.Router();


router.get("/", async(req, res)=> {
    try{
        const [stats] = await Order.aggregate([
            {
                $group:{
                    _id: null,
                    totalOrders: { $sum: 1},
                    pendingOrders: {
                        $sum: {$cond: [{$eq: ["$status", "PENDING"]}, 1, 0]}
                    },
                    paidOrders: {
                        $sum: {$cond: [{$eq: ["$status", "PAID"]}, 1, 0]}
                    },
                    failedOrders: {
                        $sum: {$cond: [{$eq: ["$status", "FAILED"]}, 1, 0]}
                    },
                    revenueInPaise: {
                        $sum: {
                            $cond:[
                                {$eq: ["$status", "PAID"]},
                                "$totalInPaise",
                                0
                            ]
                        }
                    }
                }
            },
            {$project: {_id: 0}}
        ]);

        res.json(stats ?? {
            totalOrders: 0,
            pendingOrders: 0,
            paidOrders: 0,
            failedOrders: 0,
            revenueInPaise: 0
        })

    }catch(error){
        res.status(500).json({message: error.message})
    }
});


module.exports = router;