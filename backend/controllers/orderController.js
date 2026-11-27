const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/product");

// 1. Place order

const placeOrder = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { shippingAddress } = req.body;

        // Validate shipping address
        const requiredFields = [
            "fullName", "phone", "address",
            "city", "state", "pincode"
        ];

        if (
            !shippingAddress ||
            requiredFields.some(field =>
                typeof shippingAddress[field] !== "string" ||
                !shippingAddress[field].trim()
            )
        ) {
            return res.status(400).json({
                message: "Please provide complete shipping information"
            });
        }

        let createdOrder;

        await session.withTransaction(async () => {

            // Find user's cart
            const cart = await Cart.findOne({
                user: req.user.id
            }).session(session);

            if (!cart || cart.items.length === 0) {
                const error = new Error("Your cart is empty");
                error.statusCode = 400;
                throw error;
            }

            const orderItems = [];
            let totalAmount = 0;

            // Check products and prepare order
            for (const item of cart.items) {
                const product = await Product.findById(
                    item.product
                ).session(session);

                if (!product) {
                    const error = new Error("Product not found");
                    error.statusCode = 404;
                    throw error;
                }

                if (
                    !Number.isInteger(item.quantity) ||
                    item.quantity < 1 ||
                    product.stock < item.quantity
                ) {
                    const error = new Error(
                        `Insufficient stock for ${product.name}`
                    );
                    error.statusCode = 400;
                    throw error;
                }

                orderItems.push({
                    product: product._id,
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity
                });

                totalAmount += product.price * item.quantity;
            }

            // Reduce stock
            for (const item of orderItems) {
                const updatedProduct = await Product.findOneAndUpdate(
                    {
                        _id: item.product,
                        stock: { $gte: item.quantity }
                    },
                    {
                        $inc: { stock: -item.quantity }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!updatedProduct) {
                    const error = new Error(
                        `Insufficient stock for ${item.name}`
                    );
                    error.statusCode = 400;
                    throw error;
                }
            }

            // Create order
            const orders = await Order.create([{
                user: req.user.id,
                items: orderItems,
                shippingAddress: {
                    fullName: shippingAddress.fullName.trim(),
                    phone: shippingAddress.phone.trim(),
                    address: shippingAddress.address.trim(),
                    city: shippingAddress.city.trim(),
                    state: shippingAddress.state.trim(),
                    pincode: shippingAddress.pincode.trim()
                },
                totalAmount
            }], { session });

            createdOrder = orders[0];

            // Clear cart
            cart.items = [];
            await cart.save({ session });
        });

        return res.status(201).json({
            message: "Order placed successfully",
            order: createdOrder
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });

    } finally {
        await session.endSession();
    }
};


// 2. Get logged-in user's orders
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Your orders fetched successfully",
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 3. Admin gets all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "All orders fetched successfully",
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 4. Admin updates order status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Use Pending, Processing, Shipped or Delivered."
            });
        }

        const order = await Order.findById(req.params.id);

if (!order) {
    return res.status(404).json({
        message: "Order not found"
    });
}

// Prevent updating cancelled orders
if (order.status === "Cancelled") {
    return res.status(400).json({
        message: "Cancelled orders cannot be updated"
    });
}

// Update order status
order.status = status;
await order.save();

        
        return res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid order ID"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
};


// 5. Customer cancels a pending order
const cancelOrder = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        let cancelledOrder;

        await session.withTransaction(async () => {

            // Find the user's pending order
            const order = await Order.findOne({
                _id: req.params.id,
                user: req.user.id,
                status: "Pending"
            }).session(session);

            if (!order) {
                throw new Error("ORDER_NOT_FOUND");
            }

            // Restore product stock
            for (const item of order.items) {
                const product = await Product.findByIdAndUpdate(
                    item.product,
                    { $inc: { stock: item.quantity } },
                    { new: true, session }
                );

                if (!product) {
                    throw new Error("PRODUCT_NOT_FOUND");
                }
            }

            // Update order status
            order.status = "Cancelled";
            await order.save({ session });

            cancelledOrder = order;
        });

        return res.status(200).json({
            message: "Order cancelled successfully",
            order: cancelledOrder
        });

    } catch (error) {

        if (error.message === "ORDER_NOT_FOUND") {
            return res.status(404).json({
                message: "Order not found or it is not pending"
            });
        }

        if (error.message === "PRODUCT_NOT_FOUND") {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(500).json({
            message: error.message
        });

    } finally {
        await session.endSession();
    }
};

module.exports = {
    placeOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    cancelOrder
};
