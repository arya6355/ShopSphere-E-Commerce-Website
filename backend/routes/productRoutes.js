const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {

    const newProduct = new Product({
      name: req.body.name,
      price: req.body.price,
      image: req.body.image,
      category: req.body.category,
      description: req.body.description
    });

    const savedProduct = await newProduct.save();

    res.json({
      message: "Product Added Successfully",
      product: savedProduct
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;    