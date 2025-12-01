const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock
} = require('../controllers/productController');
const { auth, adminAuth } = require('../middleware/auth');
const { uploadProductImage } = require('../middleware/upload');
const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);

// Admin routes
router.post('/', auth, adminAuth, createProduct);
router.put('/:id', auth, adminAuth, updateProduct);
router.delete('/:id', auth, adminAuth, deleteProduct);
router.patch('/:id/stock', auth, adminAuth, updateStock);

module.exports = router;