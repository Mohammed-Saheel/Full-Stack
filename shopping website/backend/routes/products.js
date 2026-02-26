const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products - list all
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id - single
router.get('/:id', getProduct, (req, res) => {
  res.json(res.product);
});

// POST /api/products - create
router.post('/', async (req, res) => {
  const { name, price, description, category, imageUrl } = req.body;
  const product = new Product({ name, price, description, category, imageUrl });
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id - update
router.put('/:id', getProduct, async (req, res) => {
  const { name, price, description, category, imageUrl } = req.body;
  if (name !== undefined) res.product.name = name;
  if (price !== undefined) res.product.price = price;
  if (description !== undefined) res.product.description = description;
  if (category !== undefined) res.product.category = category;
  if (imageUrl !== undefined) res.product.imageUrl = imageUrl;

  try {
    const updated = await res.product.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', getProduct, async (req, res) => {
  try {
    await Product.deleteOne({ _id: req.params.id });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

async function getProduct(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
  res.product = product;
  next();
}

module.exports = router;
