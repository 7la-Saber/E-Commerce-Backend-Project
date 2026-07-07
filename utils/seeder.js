const mongoose = require('mongoose');
const dotenv = require('dotenv');

const connectDB = require('../config/db');

const Category = require('../models/categoryModel');
const Product = require('../models/productModel');
const Cart = require('../models/cartModel');
const Order = require('../models/orderModel');

dotenv.config();
connectDB();

const seedData = async () => {
    try {
        await Order.deleteMany();
        await Cart.deleteMany();
        await Product.deleteMany();
        await Category.deleteMany();

        const createdCategories = await Category.insertMany([
            { name: 'Laptops', description: 'High performance gaming and work laptops' },
            { name: 'Accessories', description: 'Computer and mobile accessories' }
        ]);

        await Product.insertMany([
            {
                name: 'MacBook Pro M3',
                description: 'Latest Apple MacBook with M3 chip and 16GB RAM',
                price: 2500,
                stock: 10,
                category: createdCategories[0]._id 
            },
            {
                name: 'Logitech Wireless Mouse',
                description: 'Ergonomic wireless mouse with fast scrolling',
                price: 45,
                stock: 30,
                category: createdCategories[1]._id 
            }
        ]);

        console.log('Data Imported Successfully!');
        process.exit(); 
    } catch (error) {
        console.error(`Error with seeder: ${error.message}`);
        process.exit(1); 
    }
};

seedData();