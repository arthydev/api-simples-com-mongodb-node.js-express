import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import VendaMensal from "./VendasMensal.js";
import VendasMensal from "./VendasMensal.js";

const app = express();
dotenv.config();


app.use(express.json()); //Transforma as requisições do body em json.

const connetDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Conectado ao banco de dados!")
    } catch (error) {
        console.log("Erro ao conectar ao banco de dados!")
    }
} // Cria a conexão com o banco de dados em um função assíncrona onde ela aguarda a conexão ser estabelecida ou retorna um erro.



connetDB();

// CREATE: rota post para registar uma venda
app.post("/vendas", async (req, res) =>{
    try {
        const novaVendaMensal = await VendaMensal.create(req.body)
        res.json(novaVendaMensal)
    } catch (error) {
        res.json({error: error})
    }
})


// READ: Rota get para obter todas as vendas realizadas
app.get("/vendas", async (req, res) => {
    try {
        const vendasMensais = await VendaMensal.find()
        res.json(vendasMensais)
    } catch (error) {
        res.json({error: error})
    }
})

// UPDATE: Rota put para buscar e atualizar uma venda pelo Id
app.put("/vendas/:id", async (req, res) =>{
    try {
        const novaVendaMensal = await VendasMensal.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        )
        res.json(novaVendaMensal)
    } catch (error) {
        res.json({error: error})
    }
})

// DELETE: Rota para deletar uma venda pelo Id

app.delete("/vendas/:id", async (req, res) => {
    try {
        const vendaMensalExcluida = await VendaMensal.findByIdAndDelete(
            req.params.id,
        )
        res.json(vendaMensalExcluida)
    } catch (error) {
        res.json({error: error})
    }
})

app.listen(3030, () => {
    console.log("Servidor rodando!")
}) //Inicia o servidor express na rota 3030