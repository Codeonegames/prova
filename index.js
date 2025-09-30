import express from 'express';
import {listarLivros, buscarLivroPorAutor, buscarLivroPorId} from './servico.js';
import Livros from './dados.js'

const app = express();

app.get("/livros", (req, res) => {
    const busca = req.query.busca;
    if (busca.length === 0) {
        return res.status(404).json({mensagem: "nenhum livro encontrado."});
    }
    return res.json(busca);

    return res.json(servico.listarLivros());
    
});

app.get("/livros/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({mensagem:"ID inválido"});
    }
    const uf = servico.buscarLivroPorId(id);
    if (!uf) {
        return res.status(404).json({mensagem:"Livro com o ID informado não encontrado."});
    }
    return res.json(uf);
});

app.listen(8080, () => {
    let Data = new Date
    console.log("Servidor Iniciado na porta 8080\nNa data:" + Data);
});