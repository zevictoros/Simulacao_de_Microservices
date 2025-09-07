const express = require('express');
const app = express();
app.use(express.json());

/**
 * Banco de dados em memória simples (propositalmente trivial)
 */
let users = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Bruno', email: 'bruno@example.com' }
];

// GET /users/:id - retorna usuário ou 404
app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const u = users.find(x => x.id === id);
  if (!u) return res.status(404).json({ error: 'user not found' });
  res.json(u);
});

// POST /users - cria usuário (sem validação robusta)
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'missing fields' });
  const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Endpoint que retorna todos (uso interno/manual)
app.get('/users', (req, res) => {
  res.json(users);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`user-service listening on ${PORT}`));
