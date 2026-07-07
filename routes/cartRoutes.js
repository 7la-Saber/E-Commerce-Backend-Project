const express = require('express');
const router = express.Router();
const { addToCart, getCart, removeFromCart, updateCartQuantity } = require('../controllers/cartController');

router.post('/', addToCart);       
router.get('/', getCart);         
router.delete('/:productId', removeFromCart); 
router.put('/', updateCartQuantity); // السطر الجديد للتعديل (PUT)

module.exports = router;