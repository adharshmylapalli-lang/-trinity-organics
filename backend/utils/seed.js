const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { users, products } = require('./seedData');

dotenv.config();

const seedData = async () => {
  try {
    try {
      await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/trinity-organics', {
        serverSelectionTimeoutMS: 2000,
      });
      global.useMockDB = false;
    } catch (err) {
      console.warn('⚠️ MongoDB not available. Seeding local offline JSON database instead!');
      global.useMockDB = true;
    }

    // Clear old data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    console.log('Existing data cleared.');

    // Seed users (pre-save hook will hash passwords)
    const seededUsers = [];
    for (const u of users) {
      const newUser = new User(u);
      await newUser.save();
      seededUsers.push(newUser);
    }
    console.log(`${seededUsers.length} users seeded.`);

    // Seed products
    const seededProducts = await Product.insertMany(products);
    console.log(`${seededProducts.length} products seeded.`);

    console.log('Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error with seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
