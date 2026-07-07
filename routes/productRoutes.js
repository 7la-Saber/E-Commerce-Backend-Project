const express = require('express');
const router = express.Router();

const { 
    createProduct, 
    getProducts, 
    getProductById, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');

router.post('/', createProduct); 
router.get('/', getProducts);   
router.get('/:id', getProductById);   // عرض بالـ ID
router.put('/:id', updateProduct);     // تحديث بالـ ID
router.delete('/:id', deleteProduct);  // مسح بالـ ID

module.exports = router;