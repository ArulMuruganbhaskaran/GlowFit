const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../models/db');
const authMiddleware = require('../middleware/auth');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Multer 2.x config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/i;
    if (allowed.test(path.extname(file.originalname)) && allowed.test(file.mimetype)) {
      return cb(null, true);
    }
    cb(new Error('Only JPEG, PNG, WEBP images are allowed'));
  },
});

function detectSkinTone(r, g, b) {
  if (r > 220 && g > 175 && b > 140) return 'fair';
  if (r > 195 && g > 150 && b > 110) return 'light';
  if (r > 160 && g > 115 && b > 85) return 'medium';
  if (r > 130 && g > 90 && b > 60) return 'olive';
  if (r > 100 && g > 65 && b > 40) return 'tan';
  return 'deep';
}

// POST /api/upload
router.post('/', authMiddleware, upload.single('image'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const filename = req.file.filename;
    const { r, g, b } = req.body;

    let skinTone = 'medium';
    if (r && g && b) {
      skinTone = detectSkinTone(parseInt(r), parseInt(g), parseInt(b));
    }

    const record = db.uploads.insert({
      user_id: req.user.id,
      filename,
      skin_tone: skinTone,
      face_shape: 'Oval',
      body_type: 'Average',
    });

    res.status(201).json({
      message: 'Upload successful! ✨',
      id: record.id,
      fileUrl: `/uploads/${filename}`,
      analysis: { skinTone, faceShape: 'Oval', bodyType: 'Average' },
    });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
});

// GET /api/upload
router.get('/', authMiddleware, (req, res) => {
  try {
    const rows = db.uploads.findByUser(req.user.id, 10);
    res.json({
      uploads: rows.map((r) => ({
        id: r.id,
        fileUrl: `/uploads/${r.filename}`,
        skinTone: r.skin_tone,
        faceShape: r.face_shape,
        bodyType: r.body_type,
        createdAt: r.created_at,
      })),
    });
  } catch (err) {
    console.error('Get uploads error:', err);
    res.status(500).json({ error: 'Failed to fetch uploads' });
  }
});

// Multer error middleware
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'File too large (max 5MB)' });
    return res.status(400).json({ error: err.message });
  }
  if (err) return res.status(400).json({ error: err.message });
  next();
});

module.exports = router;
