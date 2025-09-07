// API Gateway: centraliza o acesso externo e roteia para os microservices
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Roteamento para cada serviço interno
app.use('/users', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true }));
app.use('/orders', createProxyMiddleware({ target: 'http://localhost:3002', changeOrigin: true }));
app.use('/payments', createProxyMiddleware({ target: 'http://localhost:3003', changeOrigin: true }));

app.listen(3000, () => console.log('API Gateway rodando na porta 3000'));
