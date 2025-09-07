const express = require('express');
const app = express();
app.use(express.json());

/**
 * payment-service simples que simula processamento lento e sem limites.
 * Sem autenticação, sem rate limiting, sem pool de conexões -> causa lentidão em cascata.
 */

// Simula um endpoint que processa pagamento (aqui apenas responde após demora)
app.get('/payments', (req, res) => {
  // Simula uma operação custosa/latente (5s)
  setTimeout(() => {
    res.json({
      status: 'ok',
      provider: 'simulated',
      processedAt: new Date().toISOString()
    });
  }, 5000); // 5000ms = 5s de latência proposital
});

// Health-check simples
app.get('/health', (req, res) => {
  res.json({ status: 'up' });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`payment-service listening on ${PORT}`));
