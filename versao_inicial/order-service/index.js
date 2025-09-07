const express = require('express');
const axios = require('axios'); // chamdas diretas sem controle de falha
const app = express();
app.use(express.json());

/**
 * Serviço de pedidos que orquestra chamadas diretas para user-service e payment-service.
 * Não há timeout, retry, circuit breaker ou validação robusta — propositalmente frágil.
 */

// Simples "banco" de pedidos em memória
let orders = [];
let nextOrderId = 1;

// POST /orders - cria um pedido consultando user-service e payment-service diretamente
app.post('/orders', async (req, res) => {
  try {
    // EXEMPLO: espera que body contenha { userId, items }
    const { userId, items } = req.body;
    if (!userId || !items) return res.status(400).json({ error: 'missing userId or items' });

    // Chamada direta ao user-service (sem timeout e sem tratamento sofisticado)
    const userResp = await axios.get(`http://localhost:3001/users/${userId}`);
    const user = userResp.data;

    // Lógica de negócio concentrada (God Service): calcula total, taxas, valida estoque etc. (simulado aqui)
    // (tudo feito dentro do order-service: violação SRP)
    const total = items.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0);

    // Chama payment-service diretamente (sem circuit breaker), se payment estiver lento, isso fica bloqueado
    const paymentResp = await axios.get(`http://localhost:3003/payments`);
    const payment = paymentResp.data;

    // Cria pedido
    const order = {
      id: nextOrderId++,
      user,
      items,
      total,
      paymentStatus: payment.status || 'unknown',
      createdAt: new Date().toISOString()
    };
    orders.push(order);

    // Retorna pedido criado
    res.status(201).json(order);
  } catch (err) {
    // Tratamento mínimo — propaga erro genérico ao cliente
    console.error('order-service error:', err.message);
    res.status(500).json({ error: 'failed to create order', detail: err.message });
  }
});

// GET /orders - lista pedidos (simples)
app.get('/orders', (req, res) => {
  res.json(orders);
});

// GET /orders/:id - busca pedido
app.get('/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const o = orders.find(x => x.id === id);
  if (!o) return res.status(404).json({ error: 'order not found' });
  res.json(o);
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`order-service listening on ${PORT}`));
