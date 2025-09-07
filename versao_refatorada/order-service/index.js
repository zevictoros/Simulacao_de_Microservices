// Serviço de Pedidos (Order Service) com uso de Bulkhead e Circuit Breaker
const express = require('express');
const fetch = require('node-fetch');
const CircuitBreaker = require('../common/circuitBreaker');
const Bulkhead = require('../common/bulkhead');

const app = express();
app.use(express.json());

const bulkhead = new Bulkhead(3); // máximo 3 requisições simultâneas

// Circuit Breaker para user-service
const userBreaker = new CircuitBreaker(async (id) => {
  const res = await fetch(`http://localhost:3001/${id}`);
  return res.json();
}, 3, 2, 3000);

// Circuit Breaker para payment-service
const paymentBreaker = new CircuitBreaker(async () => {
  const res = await fetch('http://localhost:3003/');
  return res.json();
}, 3, 2, 3000);

// Criação de pedidos
app.post('/', async (req, res) => {
  try {
    // Isolamento com Bulkhead + Circuit Breaker
    const user = await bulkhead.execute(() => userBreaker.call(1));
    const payment = await bulkhead.execute(() => paymentBreaker.call());

    return res.send({ orderId: Date.now(), user, payment });
  } catch (err) {
    return res.status(500).send({ error: err.message });
  }
});

app.listen(3002, () => console.log('order-service rodando na porta 3002'));
