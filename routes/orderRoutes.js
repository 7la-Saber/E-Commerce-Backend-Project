const express = require('express');
const router = express.Router();
const { checkout, getMyOrders } = require('../controllers/orderController');

router.post('/checkout', checkout); // Trigger checkout
router.get('/my-orders', getMyOrders); // Get order history

module.exports = router;