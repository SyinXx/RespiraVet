const express = require('express');
const path = require('path');
require('dotenv').config();
const { connectDB } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'introPage.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/intro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'introPage.html'));
});

app.get('/atlas', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/organ', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'organ.html'));
});

app.get('/api/organs', async (req, res) => {
  try {
    const { db } = await connectDB();
    const organs = await db.collection('organs').find({}).sort({ id: 1 }).toArray();
    res.json(organs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load organs database.' });
  }
});

app.get('/api/organs/:slug', async (req, res) => {
  try {
    const { db } = await connectDB();
    const param = req.params.slug.toLowerCase();
    const numericId = Number(param);

    const query = Number.isInteger(numericId)
      ? {
          $or: [
            { slug: { $regex: `^${escapeRegex(param)}$`, $options: 'i' } },
            { id: numericId },
            { id: req.params.slug },
          ],
        }
      : { slug: { $regex: `^${escapeRegex(param)}$`, $options: 'i' } };

    const organ = await db.collection('organs').findOne(query);
    if (!organ) {
      return res.status(404).json({ error: 'Organ not found.' });
    }
    res.json(organ);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load organ details.' });
  }
});

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`RepraVet server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB Atlas:', err);
    process.exit(1);
  });
