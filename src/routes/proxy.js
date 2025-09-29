const express = require('express');
const router = express.Router();
const proxyService = require('../services/ProxyService');

router.get('/score', async (req, res) => {
  const { cpf } = req.query;

  if (!cpf) {
    return res.status(400).json({ error: 'Parâmetro cpf é obrigatório' });
  }

  try {
    const result = await proxyService.enqueueRequest({ cpf });
    res.json(result);
  } catch (err) {
    console.error('Erro no Proxy:', err.message);
    res.status(500).json({ error: 'Erro ao consultar serviço upstream' });
  }
});

module.exports = router;
