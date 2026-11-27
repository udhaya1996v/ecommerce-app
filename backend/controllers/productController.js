
const Product = require("../models/product.js");

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            category,
            stock,
            image
        } = req.body;

        if (!name || price == null || !description || !category || stock == null) {
            return res.status(400).json({
                message: "Please provide all required product details"
            });
        }

        const product = await Product.create({
            name,
            price,
            description,
            category,
            stock,
            image
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            message: error.message
        });
    }
};


// GET ALL PRODUCTS
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.message
        });
    }
};


// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        const statusCode =
            error.name === "CastError" ||
            error.name === "ValidationError" ? 400 : 500;

        res.status(statusCode).json({
            message: error.message
        });
    }
};


// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.message
        });
    }
};


module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
