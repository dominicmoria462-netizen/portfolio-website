const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, description, technologies, image_url, github_link, live_link FROM projects ORDER BY created_at DESC'
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

