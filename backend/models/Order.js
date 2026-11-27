
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    // Customer who placed the order
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Products purchased
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            name: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true,
                min:0
            },
            quantity: {
                type: Number,
                required: true,
                min:1
            }
        }
    ],


shippingAddress: {
    fullName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    pincode: {
        type: String,
        required: true
    }
},

    // Total order amount
    totalAmount: {
        type: Number,
        required: true,
        min:0
    },

    // Order status
    status: {
        type: String,
        enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
        default: "Pending"
    }

}, { timestamps: true });





module.exports = mongoose.model("Order", orderSchema);
