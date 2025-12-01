const express = require('express');
const {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrderStatus,
  getAllOrders
} = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');
const { uploadPrescription } = require('../middleware/upload');
const router = express.Router();

router.post('/', auth, uploadPrescription.array('prescriptions', 5), createOrder);
router.get('/my-orders', auth, getUserOrders);
router.get('/:id', auth, getOrder);

// Admin routes
router.get('/', auth, adminAuth, getAllOrders);
router.put('/:id/status', auth, adminAuth, updateOrderStatus);

module.exports = router;