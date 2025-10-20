const express = require("express");
const router = express.Router({ mergeParams: true });
const Persiana = require("../models/persiana");

// Criar nova persiana
router.post("/", async (req, res) => {
  try {
    const novaPersiana = new Persiana(req.body);
    await novaPersiana.save();
    res.status(201).json(novaPersiana);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao criar persiana" });
  }
});

// Listar todas
router.get("/", async (req, res) => {
  try {
    const lista = await Persiana.find();
    res.json(lista);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar persianas" });
  }
});

// Obter persiana por id
router.get("/:id", async (req, res) => {
  try {
    const persiana = await Persiana.findById(req.params.id);
    if (!persiana) return res.status(404).json({ erro: "Persiana não encontrada" });
    res.json(persiana);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar persiana" });
  }
});

module.exports = router;
