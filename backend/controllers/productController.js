const Product = require('../models/Product');

// @desc    Get all products (with optional filtering)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;
    let query = {};

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Search by name or description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by price range (on base price)
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Build sort options
    let sortOption = {};
    if (sort === 'priceAsc') {
      sortOption = { price: 1 };
    } else if (sort === 'priceDesc') {
      sortOption = { price: -1 };
    } else {
      sortOption = { createdAt: -1 }; // Default new arrivals
    }

    const products = await Product.find(query).sort(sortOption);
    return res.json({ success: true, count: products.length, products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.json({ success: true, product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const { name, price, description, detailedDescription, benefits, extractionMethod, category, images, sizes, stock } = req.body;

    const product = new Product({
      name,
      price,
      description,
      detailedDescription,
      benefits,
      extractionMethod,
      category,
      images,
      sizes,
      stock,
    });

    const createdProduct = await product.save();
    return res.status(201).json({ success: true, product: createdProduct });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const { name, price, description, detailedDescription, benefits, extractionMethod, category, images, sizes, stock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name !== undefined ? name : product.name;
      product.price = price !== undefined ? price : product.price;
      product.description = description !== undefined ? description : product.description;
      product.detailedDescription = detailedDescription !== undefined ? detailedDescription : product.detailedDescription;
      product.benefits = benefits !== undefined ? benefits : product.benefits;
      product.extractionMethod = extractionMethod !== undefined ? extractionMethod : product.extractionMethod;
      product.category = category !== undefined ? category : product.category;
      product.images = images !== undefined ? images : product.images;
      product.sizes = sizes !== undefined ? sizes : product.sizes;
      product.stock = stock !== undefined ? stock : product.stock;

      const updatedProduct = await product.save();
      return res.json({ success: true, product: updatedProduct });
    } else {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.findByIdAndDelete(req.params.id);
      return res.json({ success: true, message: 'Product removed' });
    } else {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Seed database over HTTP (Secure Endpoint)
// @route   GET /api/products/seed
// @access  Public (Requires key)
const seedProductsEndpoint = async (req, res) => {
  try {
    const { key } = req.query;
    if (key !== 'trinityseed123') {
      return res.status(401).json({ success: false, message: 'Unauthorized. Invalid seed key.' });
    }

    const User = require('../models/User');
    const Product = require('../models/Product');
    const Order = require('../models/Order');
    const { users, products } = require('../utils/seedData');

    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    const seededUsers = [];
    for (const u of users) {
      const newUser = new User(u);
      await newUser.save();
      seededUsers.push(newUser);
    }

    const seededProducts = await Product.insertMany(products);

    return res.json({
      success: true,
      message: 'Database seeded successfully via Cloud API!',
      users: seededUsers.length,
      products: seededProducts.length,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Bulk create products (Admin only)
// @route   POST /api/products/bulk
// @access  Private/Admin
const createProductsBulk = async (req, res) => {
  try {
    const products = req.body;
    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ success: false, message: 'Please provide an array of products' });
    }

    const insertedProducts = await Product.insertMany(products);
    return res.status(201).json({ success: true, count: insertedProducts.length, products: insertedProducts });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  seedProductsEndpoint,
  createProductsBulk,
};
