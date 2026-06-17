const express = require('express');
const router = express.Router();

const validarProduto = require("../middlewares/validarProduto")
const ProdutoController = require("../controller/ProdutoController")

router.get("/", ProdutoController.listar)
router.get("/:id", ProdutoController.buscar)
router.post("/", validarProduto, ProdutoController.criar)
router.put("/:id", validarProduto, ProdutoController.atualizar)
router.delete("/:id", ProdutoController.remover)

module.exports = router;