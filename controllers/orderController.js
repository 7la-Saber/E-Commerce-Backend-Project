const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

const STATIC_USER_ID = "test_user_123";

// 1. Checkout: Convert Cart to Permanent Order
exports.checkout = async (req, res) => {
    try {
        // Find the user's cart and bring product details to get prices
        const cart = await Cart.findOne({ userId: STATIC_USER_ID }).populate('items.product');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Your cart is empty. Cannot checkout." });
        }

        let totalPrice = 0;
        
        // Map cart items to order items and calculate total price server-side
        const orderItems = cart.items.map(item => {
            const productPrice = item.product.price;
            totalPrice += productPrice * item.quantity;
            
            return {
                product: item.product._id,
                quantity: item.quantity,
                price: productPrice
            };
        });

        // Create the permanent order document
        const order = await Order.create({
            userId: STATIC_USER_ID,
            items: orderItems,
            totalPrice: totalPrice
        });

        // Clear the user's cart after successful checkout
        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Get past orders for the user (Order History)
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: STATIC_USER_ID }).populate('items.product');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};