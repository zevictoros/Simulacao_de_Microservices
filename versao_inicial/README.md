# versao_inicial (arquitetura falha)

Este diretório contém a versão inicial propositalmente frágil da simulação:
- user-service (porta 3001)
- order-service (porta 3002)
- payment-service (porta 3003)

## Como rodar (local)

Abra 3 terminais separados e, em cada um, faça:

### user-service
cd versao_inicial/user-service
npm install
npm start

### order-service
cd versao_inicial/order-service
npm install
npm start

### payment-service
cd versao_inicial/payment-service
npm install
npm start

## Notas sobre a arquitetura (intencionalmente frágil)
- Chamadas diretas entre serviços sem circuit breaker, sem timeouts robustos e sem retry/backoff.
- `order-service` concentra lógica de negócio (God Service).
- `payment-service` simula latência (5s) — pode causar bloqueio e falhas em cascata no `order-service`.
- Não há autenticação, rate limiting, logging estruturado nem documentação de API.
