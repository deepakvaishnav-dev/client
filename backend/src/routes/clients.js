const express = require('express');
const jwt = require('jsonwebtoken');
const Client = require('../models/Client');
const User = require('../models/User');

const router = express.Router();

// Middleware to verify JWT (simplified, in real app use proper auth middleware)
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

// Get all clients (admin only)
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const clients = await Client.find().populate('user', 'name email');
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get current user's client profile
router.get('/me', auth, async (req, res) => {
  try {
    const client = await Client.findOne({ user: req.user.id }).populate('user', 'name email');
    if (!client) {
      return res.status(404).json({ message: 'Client profile not found' });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get client by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).populate('user', 'name email');
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    // Check if user is admin or the client themselves
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin' && client.user._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create client
router.post('/', auth, async (req, res) => {
  try {
    const { phone, address, company, notes } = req.body;

    const client = new Client({
      user: req.user.id,
      phone,
      address,
      company,
      notes,
    });

    await client.save();
    await client.populate('user', 'name email');

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update client
router.put('/:id', auth, async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    // Check if user is admin or the client themselves
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin' && client.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { phone, address, company, notes } = req.body;
    client.phone = phone || client.phone;
    client.address = address || client.address;
    client.company = company || client.company;
    client.notes = notes || client.notes;

    await client.save();
    await client.populate('user', 'name email');

    res.json(client);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete client
router.delete('/:id', auth, async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    // Check if user is admin or the client themselves
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin' && client.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await client.remove();
    res.json({ message: 'Client deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
