const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const admin = require('../middleware/admin');

const router = express.Router();
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/products?category=Abayas&search=black&sort=price-asc&minPrice=1000&maxPrice=9000&featured=true
router.get('/', async (req, res, next) => {
  try {
    const { category, search, sort, minPrice, maxPrice, featured, limit } = req.query;
    const q = {};
    if (category && category !== 'All') q.category = category;
    if (search) q.name = { $regex: escapeRegex(search), $options: 'i' };
    if (featured === 'true') q.featured = true;
    if (minPrice || maxPrice) {
      q.price = {};
      if (minPrice) q.price.$gte = Number(minPrice);
      if (maxPrice) q.price.$lte = Number(maxPrice);
    }
    const sorts = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      rating: { rating: -1 },
      newest: { createdAt: -1 },
    };
    const products = await Product.find(q)
      .sort(sorts[sort] || { createdAt: -1 })
      .limit(Number(limit) || 100);
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:idOrSlug
router.get('/:idOrSlug', async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    const product = mongoose.isValidObjectId(idOrSlug)
      ? await Product.findById(idOrSlug)
      : await Product.findOne({ slug: idOrSlug });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// Admin routes (send header x-admin-key)
router.post('/', admin, async (req, res, next) => {
  try {
    res.status(201).json(await Product.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.put('/:id', admin, async (req, res, next) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', admin, async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
