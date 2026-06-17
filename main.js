const express = require('express');
const app = express();
const axios = require('axios')
app.use(express.json());
const PORT = 3000;

let produtos = [
 { id: 1, nome: 'Notebook', preco: 2500.00 },
 { id: 2, nome: 'Mouse', preco: 89.90 },
 { id: 3, nome: 'Teclado', preco: 149.00 },
];


app.get('/', (req, res) => {
 res.send('Olá, Mundo! Minha primeira API com Express.');
});

app.get("/produtos", (req, res) => {
    res.status(200).json(produtos)
})

app.get("/produtos/:id", (req, res) => {
    const prod = produtos.find(p => p.id === parseInt(req.params.id))

    if (!prod) {
        return res.status(404).json({ error: "Produto não encontrado" })
    }
    
    res.status(200).json(prod)
})

app.post("/produtos", (req, res) => {
    const { nome, preco } = req.body

    if (!nome || !preco) {
        return res.status(400).json({ error: "Nome e preço são obrigatórios" })
    }

    const novoId = produtos.length > 0 ?
    Math.max(...produtos.map(p => p.id)) + 1 : 1

    const novoProduto = { id: novoId, nome, preco }
    produtos.push(novoProduto)
    res.status(201).json(novoProduto)
})

app.get("/gatos", async (req, res)=> {
    try {
        const resposta = await axios.get("https://cataas.com/cat")
        res.send(resposta.data)
    } catch(error) {
        console.error("erro")
    }
})

app.listen(PORT, () => {
 console.log(`Servidor rodando em http://localhost:${PORT}`);
});
