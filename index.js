const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/productModel.js")

const app = express();
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World!")
});

// post request
app.post("/api/products", async(req,res) => {
    try{
        const product = await Product.create(req.body)
        res.status(200).json(product)
    }
    catch(e){
        res.status(500).json({message:e.message})
    }
})

//get all product 
app.get("/api/allproducts", async(req,res)=>{
    try{
        const products = await Product.find()
        res.status(200).json(products)  
    }
    catch(e){
        res.status(500).json({message:e.message})
    }
})


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to database!")
        app.listen(process.env.PORT, () => {
            console.log(`App is running at port ${process.env.PORT}`)
        })
    })
    .catch((e) => console.log("Connection Failed!", e.message))