const express = require('express');
const {
  processKPayPayment,
  processWavePayPayment,
  processCBPayPayment,
  processAyaPayPayment,
  verifyPayment
} = require('../controllers/paymentController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.post('/kpay', auth, processKPayPayment);
router.post('/wavepay', auth, processWavePayPayment);
router.post('/cbpay', auth, processCBPayPayment);
router.post('/ayapay', auth, processAyaPayPayment);
router.get('/verify/:orderId', auth, verifyPayment);

module.exports = router;