const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const INITIAL_BALANCE = 10000000;
const RATE_PER_HOUR = 100;          // $100 per hour
const POINT_INTERVAL_MS = 3000;     // chart point spacing (matches frontend polling)
const HISTORY_POINTS = 50;
const START_MS = Date.now();        // resets on server restart (demo)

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

// Balance at a given moment: initial + $100 for every elapsed hour
const balanceAt = (timeMs) => {
  const elapsedHours = Math.max(0, timeMs - START_MS) / 3_600_000;
  return INITIAL_BALANCE + elapsedHours * RATE_PER_HOUR;
};

// GET /api/investment - protected, returns current balance and history
router.get('/', protectInvestment, (req, res) => {
  const now = Date.now();
  const balance = balanceAt(now);
  const change = balance - INITIAL_BALANCE;
  const changePercent = ((change / INITIAL_BALANCE) * 100).toFixed(2);

  const history = Array.from({ length: HISTORY_POINTS }, (_, i) => {
    const t = now - (HISTORY_POINTS - 1 - i) * POINT_INTERVAL_MS;
    return { time: t, balance: parseFloat(balanceAt(t).toFixed(2)) };
  });

  res.json({
    balance: parseFloat(balance.toFixed(2)),
    initial: INITIAL_BALANCE,
    change: parseFloat(change.toFixed(2)),
    changePercent,
    history,
  });
});

module.exports = router;