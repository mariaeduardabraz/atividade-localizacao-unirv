const express = require('express');
const cors = require('cors');

const app = express();
const PORTA = 5000;

app.use(cors());

// definição dos dados da localização usando latitude e longitude
const localizacao = {
  nome: "Universidade de Rio Verde - Bloco 1",
  lat: -17.78625,
  lng: -50.96211
};

app.get('/api/localizacao', (req, res) => {
  console.log("Enviando dados de localização para o frontend...");
  res.json(localizacao);
});

app.listen(PORTA, () => {
  console.log(`Servidor backend rodando em http://localhost:${PORTA}`);
});