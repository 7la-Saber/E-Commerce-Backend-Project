const Cart = require('../models/cartModel');

const STATIC_USER_ID = "test_user_123"; // Dummy User ID for development

// 1. Add item or update quantity in Cart
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        let cart = await Cart.findOne({ userId: STATIC_USER_ID });

        if (!cart) {
            // If no cart exists for the user, create a new one
            cart = await Cart.create({
                userId: STATIC_USER_ID,
                items: [{ product: productId, quantity }]
            });
        } else {
            // Check if product already exists in the cart
            const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

            if (itemIndex > -1) {
                // If product exists, increase quantity
                cart.items[itemIndex].quantity += quantity;
            } else {
                // If product does not exist, push to array
                cart.items.push({ product: productId, quantity });
            }
            await cart.save();
        }
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Get User Cart with Product details (populate)
exports.getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: STATIC_USER_ID }).populate('items.product');
        if (!cart) {
            return res.status(200).json({ items: [] });
        }
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Remove an item from Cart
exports.removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;
        let cart = await Cart.findOne({ userId: STATIC_USER_ID });

        if (cart) {
            cart.items = cart.items.filter(item => item.product.toString() !== productId);
            await cart.save();
        }
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Update product quantity in Cart
exports.updateCartQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        let cart = await Cart.findOne({ userId: STATIC_USER_ID });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity = quantity;
            await cart.save();
            res.status(200).json(cart);
        } else {
            res.status(404).json({ message: "Product not found in cart" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};