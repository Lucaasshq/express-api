function validarProduto(req, res, next) {
    const { nome, preco } = req.body

    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({ error: "Nome é obrigatório e deve ser uma string não vazia" })
    }

    if (preco === undefined || typeof preco !== 'number' || preco < 0) {
        return res.status(400).json({ error: "Preço é obrigatório e deve ser um número positivo" })
    }
    next();
}

module.exports = validarProduto;