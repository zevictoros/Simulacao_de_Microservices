// Bulkhead: limita chamadas simultâneas para evitar sobrecarga global
class Bulkhead {
  constructor(limit = 5) {
    this.limit = limit;
    this.active = 0;
  }

  async execute(fn) {
    if (this.active >= this.limit) {
      throw new Error('Bulkhead: limite de requisições simultâneas atingido');
    }
    this.active++;
    try {
      return await fn();
    } finally {
      this.active--;
    }
  }
}

module.exports = Bulkhead;
