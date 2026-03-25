const express = require('express');
const jwt     = require('jsonwebtoken');
const User    = require('../models/User');
const { protect } = require('../middleware/auth');
const router  = express.Router();

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'All fields required' });
    if (await User.findOne({ email }))
      return res.status(400).json({ error: 'Email already registered' });
    const user  = await User.create({ name, email, password });
    const token = signToken(user._id);
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' });

    // Hardcoded admin (safe against duplicates due to repeated requests)
    if (email === 'admin@zolilo.com' && password === 'admin123') {
      let admin = await User.findOne({ email: 'admin@zolilo.com' });
      if (!admin) {
        try {
          admin = await User.create({ name: 'Admin', email: 'admin@zolilo.com', password: 'admin123', role: 'admin' });
        } catch (e) {
          if (e.code === 11000) { // Duplicate key race condition
            admin = await User.findOne({ email: 'admin@zolilo.com' });
          } else {
            throw e;
          }
        }
      }
      return res.json({ token: signToken(admin._id), user: { id: admin._id, name: admin.name, email: admin.email, role: 'admin' } });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } });
});

module.exports = router;
