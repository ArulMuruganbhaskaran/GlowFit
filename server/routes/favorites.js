const express = require('express');
const router = express.Router();
const db = require('../models/db');
const authMiddleware = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// GET /api/favorites
router.get('/', authMiddleware, (req, res) => {
  try {
    const rows = db.favorites.findByUser(req.user.id);
    res.json({ favorites: rows.map(formatFav) });
  } catch (err) {
    console.error('Get favorites error:', err);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// POST /api/favorites
router.post('/', authMiddleware, (req, res) => {
  try {
    const { type, name, emoji, color, material, desc, occasion, extra } = req.body;
    if (!type || !name) return res.status(400).json({ error: 'Type and name are required' });

    const record = db.favorites.insert({
      id: uuidv4(),
      user_id: req.user.id,
      type, name,
      emoji: emoji || '⭐',
      color: color || null,
      material: material || null,
      desc: desc || null,
      occasion: occasion || null,
      extra: extra ? JSON.stringify(extra) : null,
    });

    res.status(201).json({ message: 'Added to favorites 💜', id: record.id });
  } catch (err) {
    console.error('Add favorite error:', err);
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

// DELETE /api/favorites/:id
router.delete('/:id', authMiddleware, (req, res) => {
  try {
    const deleted = db.favorites.deleteById(req.params.id, req.user.id);
    if (!deleted) return res.status(404).json({ error: 'Favorite not found' });
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    console.error('Delete favorite error:', err);
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

// DELETE /api/favorites (clear all)
router.delete('/', authMiddleware, (req, res) => {
  try {
    db.favorites.clearByUser(req.user.id);
    res.json({ message: 'All favorites cleared' });
  } catch (err) {
    console.error('Clear favorites error:', err);
    res.status(500).json({ error: 'Failed to clear favorites' });
  }
});

function formatFav(r) {
  return {
    id: r.id,
    type: r.type,
    name: r.name,
    emoji: r.emoji,
    color: r.color,
    material: r.material,
    desc: r.desc,
    occasion: r.occasion,
    extra: r.extra ? JSON.parse(r.extra) : null,
    createdAt: r.created_at,
  };
}

module.exports = router;
