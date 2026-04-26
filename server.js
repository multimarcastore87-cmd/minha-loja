const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 📦 BANCO SIMPLES EM MEMÓRIA
let produtos = [
  { id: 1, nome: "iPhone 11", preco: 1800 },
  { id: 2, nome: "Galaxy A54", preco: 1400 },
  { id: 3, nome: "Redmi Note 12", preco: 1100 }
];

// 🔹 LISTAR PRODUTOS
app.get("/produtos", (req, res) => {
  res.json(produtos);
});
app.get("/dashboard", (req, res) => {
  res.sendFile(__dirname + "/public/dashboard.html");
});
// 🔹 ADICIONAR PRODUTO
app.post("/produtos", (req, res) => {
  const novo = {
    id: Date.now(),
    nome: req.body.nome,
    preco: req.body.preco
  };

  produtos.push(novo);
  res.json(novo);
});

// 🏠 LOJA
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 🧠 PAINEL
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// 🚀 SERVIDOR
app.listen(3001, () => {
  console.log("🛒 Sistema rodando em http://localhost:3001");
});