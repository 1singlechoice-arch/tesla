const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Middleware to protect investment route
const protectInvestment = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.isInvestment) {
      return res.status(403).json({ message: 'Access denied. Investment account required.' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Investment has crashed - fixed state
const initialBalance = 63007653;
const crashedBalance = 0.00;

// GET /api/investment - protected, returns crashed status
router.get('/', protectInvestment, (req, res) => {
  const change = crashedBalance - initialBalance;
  const changePercent = ((change / initialBalance) * 100).toFixed(2);

  res.json({
    balance: crashedBalance,
    initial: initialBalance,
    change: parseFloat(change.toFixed(2)),
    changePercent,
    status: 'crashed',
    message: 'Investment has crashed',
    history: [
      { time: Date.now() - 86400000, balance: initialBalance },
      { time: Date.now(), balance: crashedBalance }
    ]
  });
});

module.exports = router;