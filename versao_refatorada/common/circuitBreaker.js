// Circuit Breaker: evita falhas em cascata controlando tentativas
class CircuitBreaker {
  constructor(fn, failureThreshold = 3, successThreshold = 2, timeout = 5000) {
    this.fn = fn;
    this.failureThreshold = failureThreshold;
    this.successThreshold = successThreshold;
    this.timeout = timeout;
    this.state = 'CLOSED';
    this.failureCount = 0;
    this.successCount = 0;
    this.nextTry = Date.now();
  }

  async call(...args) {
    if (this.state === 'OPEN') {
      if (Date.now() > this.nextTry) {
        this.state = 'HALF'; // tenta novamente após timeout
      } else {
        throw new Error('Circuit Breaker aberto');
      }
    }

    try {
      const result = await Promise.race([
        this.fn(...args),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), this.timeout))
      ]);

      this.successCount++;
      if (this.state === 'HALF' && this.successCount >= this.successThreshold) {
        this.state = 'CLOSED'; // recupera
        this.failureCount = 0;
      }
      return result;
    } catch (err) {
      this.failureCount++;
      if (this.failureCount >= this.failureThreshold) {
        this.state = 'OPEN'; // abre o circuito
        this.nextTry = Date.now() + this.timeout;
      }
      throw err;
    }
  }
}

module.exports = CircuitBreaker;
