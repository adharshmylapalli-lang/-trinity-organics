const mongoose = require('mongoose');

const sizeSchema = new mongoose.Schema({
  volume: {
    type: String,
    required: true, // e.g. "500ml", "1L", "5L"
  },
  priceMultiplier: {
    type: Number,
    required: true,
    default: 1.0, // multiplier of the base price
  }
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a product name'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please add a base price'],
      default: 0.0,
    },
    description: {
      type: String,
      required: [true, 'Please add a brief description'],
    },
    detailedDescription: {
      type: String,
      default: '',
    },
    benefits: {
      type: [String],
      default: [],
    },
    extractionMethod: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
      enum: ['Groundnut Oil', 'Coconut Oil', 'Sesame Oil'],
      index: true,
    },
    images: {
      type: [String],
      default: [],
    },
    sizes: {
      type: [sizeSchema],
      default: [
        { volume: '500ml', priceMultiplier: 0.6 },
        { volume: '1L', priceMultiplier: 1.0 },
        { volume: '5L', priceMultiplier: 4.5 }
      ]
    },
    stock: {
      type: Number,
      required: [true, 'Please add stock quantity'],
      default: 0,
    }
  },
  {
    timestamps: true,
  }
);

const ProductModel = mongoose.model('Product', productSchema);

module.exports = new Proxy(ProductModel, {
  get(target, prop, receiver) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const mockModel = mockDb.Product;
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
      const MockModelClass = mockDb.Product;
      return new MockModelClass(...argumentsList);
    }
    return Reflect.construct(target, argumentsList, newTarget);
  }
});
