const express = require('express');
const router = express.Router();
const proxyService = require('../services/ProxyService');

router.get('/', (req, res) => {
  const m = proxyService.metrics();
  res.json({
    requests_total: m.requests,
    cache_hits: m.cache.hits,
    cache_misses: m.cache.misses,
    queue_size: m.queueSize
  });
});

module.exports = router;
