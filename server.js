const express = require("express");
const app = express();

app.use(express.json());

// Página inicial
app.get("/", (req, res) => {
  res.send("Minha Loja Online 🚀");
});

// Porta do Render ou Local
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});