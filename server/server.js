const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const contactRoutes = require('./routes/contact');
const projectsRoutes = require('./routes/projects');
const skillsRoutes = require('./routes/skills');

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

const pool = require('./db');

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, db: { connected: true } });
  } catch (err) {
    res.status(500).json({ ok: false, db: { connected: false, error: 'DB connection failed' } });
  }
});


app.use('/api/contact', contactRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/skills', skillsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

