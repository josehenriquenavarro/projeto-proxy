const axios = require('axios');
const CacheService = require('./CacheService');

console.log('ProxyService carregado, CLIENT_ID:', process.env.CLIENT_ID);

class ProxyService {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
    this.requests = 0;

    /* o cache fica salvo seguindo a seguinte logica: com base nas pesquisas
    nos ultimos 60 segundos, ele acessa o cache. caso queira aumentar, so mudar o valor em seg */
    this.cache = new CacheService(60);

    setInterval(() => this.processQueue(), 1000);
  }

  enqueueRequest(params) {
    return new Promise((resolve, reject) => {
      this.queue.push({ params, resolve, reject });
    });
  }

  async processQueue() {
    if (this.isProcessing || this.queue.length === 0) return;

    this.isProcessing = true;
    const { params, resolve, reject } = this.queue.shift();

    try {
      const response = await this.callUpstream(params);
      resolve(response);
    } catch (err) {
      reject(err);
    } finally {
      this.isProcessing = false;
    }
  }

  async callUpstream(params) {
    this.requests++;
    const clientId = process.env.CLIENT_ID;
    if (!clientId) {
      throw new Error('CLIENT_ID não configurado no .env');
    }

    const url = 'https://score.hsborges.dev/api/score';

    const cached = this.cache.get(url, params);
    if (cached) {
      return { ...cached, cached: true };
    }

    const response = await axios.get(url, {
      params,
      headers: { 'client-id': clientId },
      timeout: 5000,
    });

    const data = response.data;

    this.cache.set(url, params, data);

    return { ...data, cached: false };
  }

  metrics() {
    return {
      requests: this.requests,
      queueSize: this.queue.length,
      cache: this.cache.stats(),
    };
  }
}

module.exports = new ProxyService();
