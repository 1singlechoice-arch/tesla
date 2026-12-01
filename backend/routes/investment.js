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

// In-memory investment state (resets on server restart - suitable for demo)
let currentBalance = 63007653;
let history = [{ time: Date.now(), balance: 63007653 }];

// Simulate Bitcoin-like growth: small random changes every few seconds
setInterval(() => {
  // Random change between -0.3% and +0.8% to bias slightly upward like crypto growth
  const changePercent = (Math.random() * 1.1 - 0.3) / 100;
  currentBalance = Math.max(0, currentBalance * (1 + changePercent));
  history.push({ time: Date.now(), balance: parseFloat(currentBalance.toFixed(2)) });
  
  // Keep only last 100 points for chart
  if (history.length > 100) history.shift();
}, 3000); // Update every 3 seconds

// GET /api/investment - protected, returns current balance and history
router.get('/', protectInvestment, (req, res) => {
  const change = currentBalance - 63007653;
  const changePercent = ((change / 63007653) * 100).toFixed(2);

  res.json({
    balance: parseFloat(currentBalance.toFixed(2)),
    initial: 63007653,
    change: parseFloat(change.toFixed(2)),
    changePercent,
    history: history.slice(-50) // Last 50 points for chart
  });
});

module.exports = router;