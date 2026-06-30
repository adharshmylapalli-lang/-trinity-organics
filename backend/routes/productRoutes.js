const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  seedProductsEndpoint,
  createProductsBulk,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

router.get('/seed', seedProductsEndpoint);
router.post('/bulk', protect, admin, createProductsBulk);

router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;
