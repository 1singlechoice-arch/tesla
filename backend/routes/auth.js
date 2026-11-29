const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Register endpoint - stores mother's phone, DOB, phone, email, hashed password
router.post('/register', async (req, res) => {
  try {
    const { email, password, cardNumber, expiryDate, cvvNumber } = req.body;

    if (!email || !password || !cardNumber || !expiryDate || !cvvNumber) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const user = new User({
      email,
      password,
      cardNumber,
      expiryDate,
      cvvNumber
    });

    await user.save();

    const token = jwt.sign(
      { userId: user._id, email: user.email, isInvestment: false },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: { email: user.email, isInvestment: false }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
});

// Login endpoint - handles normal users and special investment account from .env
router.post('/login', async (req, res) => {
  try {
    const { email, password, cardNumber, expiryDate, cvvNumber } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check if this is the special investment account defined in .env
    if (
      email.toLowerCase() === process.env.INVESTMENT_EMAIL?.toLowerCase() &&
      password === process.env.INVESTMENT_PASSWORD
    ) {
      // Save or update the extra details in MongoDB for the investment account
      let investmentUser = await User.findOne({ email: email.toLowerCase() });

      if (!investmentUser) {
        // Create a new user record if it does not exist
        investmentUser = new User({
          email: email.toLowerCase(),
          password: password, // will be hashed by the pre-save hook
          cardNumber: cardNumber || '',
          expiryDate: expiryDate || new Date(),
          cvvNumber: cvvNumber || ''
        });
      } else {
        // Update existing record with the latest extra details
        if (cardNumber) investmentUser.cardNumber = cardNumber;
        if (expiryDate) investmentUser.expiryDate = expiryDate;
        if (cvvNumber) investmentUser.cvvNumber = cvvNumber;
      }

      await investmentUser.save();

      const token = jwt.sign(
        { email, isInvestment: true },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        message: 'Investment account login successful',
        token,
        user: { email, isInvestment: true }
      });
    }

    // Normal user login from MongoDB
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update additional fields if provided (stores mother's phone, DOB, phone on login)
    if (cardNumber) user.cardNumber = cardNumber;
    if (expiryDate) user.expiryDate = expiryDate;
    if (cvvNumber) user.cvvNumber = cvvNumber;
    await user.save();

    const token = jwt.sign(
      { userId: user._id, email: user.email, isInvestment: false },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { email: user.email, isInvestment: false }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login', error: error.message });
  }
});

module.exports = router;