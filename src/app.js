const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Hola Mundo CI/CD</title>
</head>
<body>
  <h1>Hola Mundo</h1>
  <p>Aplicación desplegada con GitHub Actions, Docker y Render.</p>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
