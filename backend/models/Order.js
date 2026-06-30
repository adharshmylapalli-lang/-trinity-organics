const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  volume: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  }
});

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    products: [orderItemSchema],
    shippingAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ['COD', 'Razorpay'],
      default: 'COD',
    },
    paymentStatus: {
      type: String,
      required: true,
      enum: ['Pending', 'Completed', 'Failed'],
      default: 'Pending',
    },
    paymentId: {
      type: String, // Razorpay Payment ID or Order ID
      default: '',
    },
    status: {
      type: String,
      required: true,
      enum: ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Placed',
    }
  },
  {
    timestamps: true,
  }
);

const OrderModel = mongoose.model('Order', orderSchema);

module.exports = new Proxy(OrderModel, {
  get(target, prop, receiver) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const mockModel = mockDb.Order;
      if (mockModel && typeof mockModel[prop] === 'function') {
        return mockModel[prop].bind(mockModel);
      }
      if (mockModel && mockModel[prop] !== undefined) {
        return mockModel[prop];
      }
    }
    const value = Reflect.get(target, prop, receiver);
    return typeof value === 'function' ? value.bind(target) : value;
  },
  construct(target, argumentsList, newTarget) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const MockModelClass = mockDb.Order;
      return new MockModelClass(...argumentsList);
    }
    return Reflect.construct(target, argumentsList, newTarget);
  }
});
