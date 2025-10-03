const express = require('express');
const jwt = require('jsonwebtoken');
const Appointment = require('../models/Appointment');
const Client = require('../models/Client');
const User = require('../models/User');
const { sendEmail } = require('../utils/mailer');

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

// Get all appointments
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    let appointments;

    if (user.role === 'admin') {
      appointments = await Appointment.find().populate('client', 'user').populate('client.user', 'name email');
    } else {
      const client = await Client.findOne({ user: req.user.id });
      if (!client) {
        return res.status(404).json({ message: 'Client profile not found' });
      }
      appointments = await Appointment.find({ client: client._id }).populate('client');
    }

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get appointment by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('client');
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    const user = await User.findById(req.user.id);
    const client = await Client.findOne({ user: req.user.id });
    if (user.role !== 'admin' && (!client || appointment.client.toString() !== client._id.toString())) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create appointment
router.post('/', auth, async (req, res) => {
  try {
    const { service, date, time, notes } = req.body;

    const client = await Client.findOne({ user: req.user.id });
    if (!client) {
      return res.status(404).json({ message: 'Client profile not found. Please create a client profile first.' });
    }

    const appointment = new Appointment({
      client: client._id,
      service,
      date,
      time,
      notes,
    });

    await appointment.save();
    await appointment.populate('client');

    // Send email notification (optional)
    try {
      const user = await User.findById(req.user.id);
      await sendEmail(
        user.email,
        'Appointment Booked',
        `Your appointment for ${service} on ${date} at ${time} has been booked.`,
        `<p>Your appointment for <strong>${service}</strong> on <strong>${date}</strong> at <strong>${time}</strong> has been booked.</p>`
      );
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the booking if email fails
    }

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment
router.put('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    const user = await User.findById(req.user.id);
    const client = await Client.findOne({ user: req.user.id });
    if (user.role !== 'admin' && (!client || appointment.client.toString() !== client._id.toString())) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { service, date, time, status, notes } = req.body;
    appointment.service = service || appointment.service;
    appointment.date = date || appointment.date;
    appointment.time = time || appointment.time;
    appointment.status = status || appointment.status;
    appointment.notes = notes || appointment.notes;

    await appointment.save();
    await appointment.populate('client');

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete appointment
router.delete('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    const user = await User.findById(req.user.id);
    const client = await Client.findOne({ user: req.user.id });
    if (user.role !== 'admin' && (!client || appointment.client.toString() !== client._id.toString())) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await appointment.deleteOne();
    res.json({ message: 'Appointment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
