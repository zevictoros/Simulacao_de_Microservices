# Versão Refatorada — Arquitetura Resiliente

Nesta versão, aplicamos padrões de resiliência e boas práticas.

## Padrões aplicados
- **API Gateway**: Centraliza as chamadas externas.
- **Circuit Breaker**: Evita cascata de falhas.
- **Bulkhead**: Limita requisições simultâneas.
- **Separação de responsabilidades**: Cada serviço faz apenas sua parte.

## Serviços
- **api-gateway** → Porta 3000
- **user-service** → Porta 3001
- **order-service** → Porta 3002
- **payment-service** → Porta 3003

## Como executar
1. Entre em cada pasta e instale dependências com `npm install`.
2. Rode os serviços com `npm start`.
3. Acesse via API Gateway: `http://localhost:3000`.
