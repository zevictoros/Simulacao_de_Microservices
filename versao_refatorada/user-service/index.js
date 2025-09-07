// Serviço de Usuário (User Service)
const express = require('express');
const app = express();
app.use(express.json());

const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'João' }
];

// Retorna usuário por ID
app.get('/:id', (req, res) => {
  const u = users.find(x => x.id == req.params.id);
  if (!u) return res.status(404).send({ error: 'Usuário não encontrado' });
  res.send(u);
});

app.listen(3001, () => console.log('user-service rodando na porta 3001'));
