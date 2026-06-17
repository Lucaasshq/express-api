
const express = require('express');
const app = express();
app.use(express.json());
const PORT = 3000;

const produtosRouter = require("./src/routes/produtos")
const logger = require("./src/middlewares/logger")
const sequelize = require("./src/database/connection")
app.use(logger)


async function iniciar() {
    try {
        await sequelize.authenticate();
        console.log("Conexão com o banco de dados estabelecida com sucesso.");
        app.use("/produtos", produtosRouter)


        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Erro ao conectar ao banco de dados:", error);
        process.exit(1);
    }
}

iniciar();


