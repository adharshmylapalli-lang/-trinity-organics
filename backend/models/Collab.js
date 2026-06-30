const mongoose = require('mongoose');

const collabSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please enter your full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please enter your mail account'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Please enter your mobile number'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Please enter collaboration details'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Contacted'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const CollabModel = mongoose.model('Collab', collabSchema);

module.exports = new Proxy(CollabModel, {
  get(target, prop, receiver) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const mockModel = mockDb.Collab;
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
      const MockModelClass = mockDb.Collab;
      return new MockModelClass(...argumentsList);
    }
    return Reflect.construct(target, argumentsList, newTarget);
  }
});
