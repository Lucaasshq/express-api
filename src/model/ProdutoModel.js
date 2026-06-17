let produtos = [
    { id: 1, nome: 'Notebook', preco: 2500.00 },
    { id: 2, nome: 'Mouse', preco: 89.90 },
];
const ProdutoModel = {
    findAll() { return produtos; },
    findById(id) { return produtos.find(p => p.id === id); },
    create(dados){
        const novo = { id: produtos.length + 1, ...dados };
        produtos.push(novo);
        return novo;
    },

    update(id, dados){
        const index = produtos.findIndex(p => p.id === id);
        if (index === -1) return null;
        produtos[index] = { id, ...dados };
        return produtos[index];
    },

    destroy(id){
        const index = produtos.findIndex(p => p.id === id);
        if (index === -1) return false;
        produtos.splice(index, 1)
        return true;
    },
}


module.exports = ProdutoModel;


