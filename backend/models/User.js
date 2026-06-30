const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
      index: true,
    },
    phone: {
      type: String,
      required: [true, 'Please add a mobile number'],
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 4, // Allow 4560 (4 chars) for the seed admin password!
    },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zipCode: { type: String, default: '' },
      phone: { type: String, default: '' },
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const UserModel = mongoose.model('User', userSchema);

module.exports = new Proxy(UserModel, {
  get(target, prop, receiver) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const mockModel = mockDb.User;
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
      const MockModelClass = mockDb.User;
      return new MockModelClass(...argumentsList);
    }
    return Reflect.construct(target, argumentsList, newTarget);
  }
});
