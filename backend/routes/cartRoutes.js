
const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart,
    updateCart,
    removeFromCart
} = require("../controllers/cartController");

const protect = require("../middleware/authMiddleware.js");

// Add product
router.post("/add", protect, addToCart);

// View cart
router.get("/", protect, getCart);

// Update quantity
router.put("/update", protect, updateCart);

// Remove product
router.delete("/remove/:productId", protect, removeFromCart);

// Test route
router.get("/test", (req, res) => {
    res.send("Cart route is working!");
});

module.exports = router;
