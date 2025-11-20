const express = require('express');
const path = require('path');
const app = express();

// Serve static files
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API route for testing
app.get('/api/hello', (req, res) => {
  res.json({ 
    message: '¡Hola! Bienvenido a tu entorno de programación en la nube',
    timestamp: new Date().toISOString()
  });
});

const PORT = 5000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Servidor corriendo en http://${HOST}:${PORT}`);
});
