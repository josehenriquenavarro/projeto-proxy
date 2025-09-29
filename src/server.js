// import
const express = require("express");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "config", ".env") });
console.log("CLIENT_ID:", process.env.CLIENT_ID);

const proxyService = require("./services/ProxyService");
const proxyRoutes = require("./routes/proxy");
const healthRoutes = require("./routes/health");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// rotas
app.use("/proxy", proxyRoutes);
app.use("/health", healthRoutes);

// rota de métricas
app.get("/metrics", (req, res) => {
  res.json(proxyService.metrics());
});

app.use(express.static(path.join(__dirname, "../public")));

// inicia servidor
app.listen(PORT, () => {
  console.log(`rodando na porta ${PORT}`);
});
