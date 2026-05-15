const express = require('express');
const router = express.Router();
const db = require('../models/db');
const authMiddleware = require('../middleware/auth');

// GET /api/history
router.get('/', authMiddleware, (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const rows = db.history.findByUser(req.user.id, limit);
    res.json({
      history: rows.map((r) => ({
        id: r.id,
        type: r.type,
        name: r.name,
        emoji: r.emoji,
        occasion: r.occasion || null,
        timestamp: new Date(r.created_at).getTime(),
      })),
    });
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// POST /api/history
router.post('/', authMiddleware, (req, res) => {
  try {
    const { type, name, emoji, occasion } = req.body;
    if (!type || !name) return res.status(400).json({ error: 'Type and name are required' });

    const record = db.history.insert({
      user_id: req.user.id, type, name,
      emoji: emoji || '⭐',
      occasion: occasion || null,
    });

    res.status(201).json({ message: 'History saved', id: record.id });
  } catch (err) {
    console.error('Add history error:', err);
    res.status(500).json({ error: 'Failed to save history' });
  }
});

// DELETE /api/history/:id
router.delete('/:id', authMiddleware, (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = db.history.deleteById(id, req.user.id);
    if (!deleted) return res.status(404).json({ error: 'History entry not found' });
    res.json({ message: 'History entry deleted' });
  } catch (err) {
    console.error('Delete history error:', err);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

// DELETE /api/history (clear all)
router.delete('/', authMiddleware, (req, res) => {
  try {
    db.history.clearByUser(req.user.id);
    res.json({ message: 'History cleared successfully' });
  } catch (err) {
    console.error('Clear history error:', err);
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

// GET /api/history/stats
router.get('/stats', authMiddleware, (req, res) => {
  try {
    const stats = db.history.statsByUser(req.user.id);
    res.json({ stats });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
