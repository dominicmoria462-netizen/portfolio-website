const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/skills
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, skill_name, level, category FROM skills ORDER BY category ASC, skill_name ASC'
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

