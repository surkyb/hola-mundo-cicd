const path = require('node:path');
const express = require('express');

const app = express();

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
