const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');
const authMiddleware = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'glowfit-ultra-secret-key-2024';
const JWT_EXPIRES = '7d';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const {
      name, email, password,
      gender = 'female',
      skinTone = 'medium',
      skinType = 'combination',
      bodyType = 'average',
      height = 165,
      weight = 60,
      lifestyle = 'casual',
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const existing = db.users.findByEmail(email);
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = db.users.insert({
      name, email: email.toLowerCase(), password: hashedPassword,
      gender, skin_tone: skinTone, skin_type: skinType,
      body_type: bodyType, height, weight, lifestyle,
    });

    const publicUser = formatUser(user);
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    res.status(201).json({ message: `Welcome to Glow Fit, ${name}! ✨`, user: publicUser, token });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const row = db.users.findByEmail(email);
    if (!row) return res.status(401).json({ error: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, row.password);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

    const publicUser = formatUser(row);
    const token = jwt.sign({ id: row.id, email: row.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    res.json({ message: `Welcome back, ${row.name}! 💜`, user: publicUser, token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/auth/profile
router.get('/profile', authMiddleware, (req, res) => {
  try {
    const row = db.users.findById(req.user.id);
    if (!row) return res.status(404).json({ error: 'User not found' });
    res.json({ user: formatUser(row) });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// PUT /api/auth/profile
router.put('/profile', authMiddleware, (req, res) => {
  try {
    const updated = db.users.update(req.user.id, {
      name: req.body.name,
      gender: req.body.gender,
      skin_tone: req.body.skinTone,
      skin_type: req.body.skinType,
      body_type: req.body.bodyType,
      height: req.body.height,
      weight: req.body.weight,
      lifestyle: req.body.lifestyle,
    });
    res.json({ message: 'Profile updated successfully', user: formatUser(updated) });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

function formatUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    gender: row.gender,
    skinTone: row.skin_tone,
    skinType: row.skin_type,
    bodyType: row.body_type,
    height: row.height,
    weight: row.weight,
    lifestyle: row.lifestyle,
    createdAt: row.created_at,
  };
}

module.exports = router;
