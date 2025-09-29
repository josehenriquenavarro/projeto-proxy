class CacheService {
  constructor(ttlSeconds = 60) {
    this.ttl = ttlSeconds * 1000; // ms
    this.cache = new Map();
    this.hits = 0;
    this.misses = 0;
  }

  _getKey(url, params) {
    return url + ":" + JSON.stringify(params);
  }

  get(url, params) {
    const key = this._getKey(url, params);
    const cached = this.cache.get(key);

    if (!cached) {
      this.misses++;
      return null;
    }

    if (Date.now() > cached.expiry) {
      this.cache.delete(key);
      this.misses++;
      return null;
    }

    this.hits++;
    return cached.value;
  }

  set(url, params, value) {
    const key = this._getKey(url, params);
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl,
    });
  }

  stats() {
    return {
      size: this.cache.size,
      hits: this.hits,
      misses: this.misses,
    };
  }
}

module.exports = CacheService;
