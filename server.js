const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Rota opcional para retornar dados das fases via API
app.get('/api/fases', (req, res) => {
  const fases = require('./public/js/fases.js');
  res.json(fases);
});

// Rota principal — serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🏝️  A Ilha dos Conjuntos está rodando em http://localhost:${PORT}`);
  console.log('   Pressione Ctrl+C para encerrar.');
});
