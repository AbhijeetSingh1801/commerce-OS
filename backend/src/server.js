const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 5001;
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");



app.use(cors());
app.use(express.json());


app.get("/api/health",(req, res)=>{
    res.status(200).json({
        message: "Backend is running."
    });
})



app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);


mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MongoDB connected");
        app.listen(PORT, ()=>{
            console.log("Server running on port" + PORT);
        });
    })
    .catch((err)=> {
        console.log("MongoDB connection failed:", err.message);
        process.exit(1);
    });







