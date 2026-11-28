const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/', productController.addProduct);
router.get('/', productController.getProducts);
router.get('/low-stock', productController.lowStockProducts);
router.get('/summary', productController.categorySummary);
router.get('/:id', productController.getProduct);
router.put('/:id', productController.updateProduct);
router.patch('/:id/stock', productController.updateStock);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
