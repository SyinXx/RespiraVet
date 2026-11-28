const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'introPage.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

function loadOrgans() {
  const filePath = path.join(__dirname, 'data', 'organs.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}


app.get('/intro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'introPage.html'));
});

app.get('/atlas', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/organ', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'organ.html'));
});

app.get('/api/organs', (req, res) => {
  try {
    const organs = loadOrgans();
    res.json(organs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load organs database.' });
  }
});

app.get('/api/organs/:slug', (req, res) => {
  try {
    const organs = loadOrgans();
    const param = req.params.slug.toLowerCase();
    const organ = organs.find(
      (o) => o.slug.toLowerCase() === param || String(o.id) === param
    );
    if (!organ) {
      return res.status(404).json({ error: 'Organ not found.' });
    }
    res.json(organ);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load organ details.' });
  }
});

app.listen(PORT, () => {
  console.log(`RepraVet server running at http://localhost:${PORT}`);
});
