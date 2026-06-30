const express = require('express');
const router = express.Router();
const {
  createRazorpayOrder,
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');

// Customer Order Routes
router.post('/', protect, createOrder);
router.post('/razorpay/create', protect, createRazorpayOrder);
router.get('/my-orders', protect, getMyOrders);

// Admin Order Routes
router.get('/admin/orders', protect, admin, getAllOrders);
router.put('/admin/orders/:id', protect, admin, updateOrderStatus);

module.exports = router;
