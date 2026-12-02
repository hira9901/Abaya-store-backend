const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const admin = require('../middleware/admin');

const router = express.Router();
const FREE_SHIPPING_ABOVE = 15000;
const SHIPPING_FEE = 250;

// POST /api/orders  – prices are always re-calculated on the server
router.post('/', async (req, res, next) => {
  try {
    const { customer, items } = req.body;
    if (!customer?.name || !customer?.phone || !customer?.address || !customer?.city) {
      return res.status(400).json({ message: 'Please fill in name, phone, address and city' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your bag is empty' });
    }

    const ids = items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: ids } });
    const map = new Map(products.map((p) => [p._id.toString(), p]));

    const orderItems = [];
    let subtotal = 0;
    for (const i of items) {
      const p = map.get(String(i.productId));
      if (!p || !p.inStock) return res.status(400).json({ message: `"${i.name || 'An item'}" is unavailable` });
      const qty = Math.max(1, Math.min(10, Number(i.qty) || 1));
      subtotal += p.price * qty;
      orderItems.push({ product: p._id, name: p.name, price: p.price, qty, size: i.size, color: i.color });
    }
    const shipping = subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
    const order = await Order.create({
      customer,
      items: orderItems,
      subtotal,
      shipping,
      total: subtotal + shipping,
    });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
});

// Admin: list all orders
router.get('/', admin, async (req, res, next) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }));
  } catch (err) {
    next(err);
  }
});

router.put('/:id/status', admin, async (req, res, next) => {
  try {
    const o = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(o);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
