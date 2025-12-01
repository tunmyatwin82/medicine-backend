const Order = require('../models/Order');

// Simulate KPay payment
exports.processKPayPayment = async (req, res) => {
  try {
    const { orderId, phone, amount } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Simulate KPay API call
    // In real implementation, you would call KPay API here
    const paymentResult = {
      success: true,
      transactionId: 'KPAY' + Date.now(),
      status: 'completed',
      amount: amount,
      method: 'kpay'
    };

    // Update order payment status
    order.paymentStatus = 'paid';
    order.paymentResult = paymentResult;
    await order.save();

    res.json({
      success: true,
      data: paymentResult,
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Simulate WavePay payment
exports.processWavePayPayment = async (req, res) => {
  try {
    const { orderId, phone, amount } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Simulate WavePay API call
    const paymentResult = {
      success: true,
      transactionId: 'WAVE' + Date.now(),
      status: 'completed',
      amount: amount,
      method: 'wavepay'
    };

    order.paymentStatus = 'paid';
    order.paymentResult = paymentResult;
    await order.save();

    res.json({
      success: true,
      data: paymentResult,
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Process CB Pay payment
exports.processCBPayPayment = async (req, res) => {
  try {
    const { orderId, phone, amount } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Simulate CB Pay API call
    const paymentResult = {
      success: true,
      transactionId: 'CBPAY' + Date.now(),
      status: 'completed',
      amount: amount,
      method: 'cbpay'
    };

    order.paymentStatus = 'paid';
    order.paymentResult = paymentResult;
    await order.save();

    res.json({
      success: true,
      data: paymentResult,
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Process Aya Pay payment
exports.processAyaPayPayment = async (req, res) => {
  try {
    const { orderId, phone, amount } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Simulate Aya Pay API call
    const paymentResult = {
      success: true,
      transactionId: 'AYA' + Date.now(),
      status: 'completed',
      amount: amount,
      method: 'ayapay'
    };

    order.paymentStatus = 'paid';
    order.paymentResult = paymentResult;
    await order.save();

    res.json({
      success: true,
      data: paymentResult,
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Verify payment status
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: {
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        paymentResult: order.paymentResult
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};