const express = require('express');
const router = express.Router();
const db = require('../models/db');
const authMiddleware = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// POST /api/share
router.post('/', authMiddleware, (req, res) => {
  try {
    const { avatarConfig, outfitName } = req.body;
    if (!avatarConfig) return res.status(400).json({ error: 'Avatar config is required' });

    const token = uuidv4().replace(/-/g, '').slice(0, 12);
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

    db.shares.insert({
      token,
      user_id: req.user.id,
      avatar_config: JSON.stringify(avatarConfig),
      outfit_name: outfitName || 'My Look',
      expires_at: expiresAt,
    });

    const shareUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/share/${token}`;
    res.status(201).json({ message: 'Shareable link created! 🔗', token, shareUrl, expiresAt });
  } catch (err) {
    console.error('Share create error:', err);
    res.status(500).json({ error: 'Failed to create shareable link' });
  }
});

// GET /api/share/:token (public)
router.get('/:token', (req, res) => {
  try {
    db.shares.deleteExpired();
    const row = db.shares.findByToken(req.params.token);
    if (!row) return res.status(404).json({ error: 'Share link not found or expired' });

    const creator = db.users.findById(row.user_id);
    res.json({
      token: row.token,
      avatarConfig: JSON.parse(row.avatar_config),
      outfitName: row.outfit_name,
      createdBy: creator?.name || 'A Glow Fit User',
      createdAt: row.created_at,
      expiresAt: row.expires_at,
    });
  } catch (err) {
    console.error('Share fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch share link' });
  }
});

// GET /api/share (list user's shares)
router.get('/', authMiddleware, (req, res) => {
  try {
    const rows = db.shares.findByUser(req.user.id);
    res.json({
      shares: rows.map((r) => ({
        token: r.token,
        outfitName: r.outfit_name,
        shareUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/share/${r.token}`,
        createdAt: r.created_at,
        expiresAt: r.expires_at,
      })),
    });
  } catch (err) {
    console.error('List shares error:', err);
    res.status(500).json({ error: 'Failed to list shares' });
  }
});

// DELETE /api/share/:token
router.delete('/:token', authMiddleware, (req, res) => {
  try {
    const deleted = db.shares.deleteByToken(req.params.token, req.user.id);
    if (!deleted) return res.status(404).json({ error: 'Share not found' });
    res.json({ message: 'Share link deleted' });
  } catch (err) {
    console.error('Delete share error:', err);
    res.status(500).json({ error: 'Failed to delete share' });
  }
});

module.exports = router;
