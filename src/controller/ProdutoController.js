const ProdutoModel = require("../model/ProdutoModel")

const ProdutoController = {
    listar(req, res){
        const produtos = ProdutoModel.findAll()
        res.json(produtos)
    },

    buscar(req,res){
        const id = parseInt(req.params.id)
        const produto = ProdutoModel.findById(id)
        if (!produto) {
            return res.status(404).json({ error: "Produto não encontrado" })
        }
        res.json(produto)
    },

    criar(req, res){
        const novo = ProdutoModel.create(req.body)
        res.status(201).json(novo)
    },

    atualizar(req, res){
        const id = parseInt(req.params.id)
        const atualizado = ProdutoModel.update(id, req.body)
        if (!atualizado) {
            return res.status(404).json({ error: "Produto não encontrado" })
        }
        res.json(atualizado)
    },

    remover(req, res){
        const id = parseInt(req.params.id)
        const removido = ProdutoModel.destroy(id)
        if (!removido) {
            return res.status(404).json({ error: "Produto não encontrado" })
        }
        res.json({ message: "Produto removido com sucesso" })
    }
}

module.exports = ProdutoController

