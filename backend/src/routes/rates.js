const express = require('express');
const jwt = require('jsonwebtoken');
const Rate = require('../models/Rate');
const User = require('../models/User');

const router = express.Router();

// Middleware to verify JWT
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get all rates
router.get('/', async (req, res) => {
  try {
    const rates = await Rate.find({ active: true });
    res.json(rates);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get rate by ID
router.get('/:id', async (req, res) => {
  try {
    const rate = await Rate.findById(req.params.id);
    if (!rate) {
      return res.status(404).json({ message: 'Rate not found' });
    }
    res.json(rate);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create rate (admin only)
router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { service, description, price, currency } = req.body;

    const rate = new Rate({
      service,
      description,
      price,
      currency,
    });

    await rate.save();
    res.status(201).json(rate);
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Service already exists' });
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
});

// Update rate (admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const rate = await Rate.findById(req.params.id);
    if (!rate) {
      return res.status(404).json({ message: 'Rate not found' });
    }

    const { service, description, price, currency, active } = req.body;
    rate.service = service || rate.service;
    rate.description = description || rate.description;
    rate.price = price !== undefined ? price : rate.price;
    rate.currency = currency || rate.currency;
    rate.active = active !== undefined ? active : rate.active;

    await rate.save();
    res.json(rate);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete rate (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const rate = await Rate.findById(req.params.id);
    if (!rate) {
      return res.status(404).json({ message: 'Rate not found' });
    }

    await rate.remove();
    res.json({ message: 'Rate deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
