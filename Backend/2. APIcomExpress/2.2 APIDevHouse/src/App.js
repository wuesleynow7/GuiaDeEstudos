//const express = require('express');
//const routes = require('./Routes');// importamos o arquivo das rotas

import express from 'express'; // esse tipo de importação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de importação
import routes from './Routes';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';

class App {
    //construtor
    constructor() {
        
        this.server = express();

        //conectamos ao banco de dados mongo DB
        mongoose.connect('mongodb+srv://devhouse:devhouse@devhouse.lscku.mongodb.net/devhouse?retryWrites=true&w=majority&appName=devhouse');
     
        //invocamos os metodos para executar assim que App for inicializado
        this.middlewares();
        this.routes();
    }


    //metodos
    middlewares(){

        //sempre aplicamos os cors no inicios do middlewares
        this.server.use(cors());//se passarmos o cors assim a API se torna publica e todos podem acessa-la qualquer (dominio, url, etc.) ler documentação


        this.server.use(express.json()); //avisamos para o express que vamos utilizar o json
        this.server.use(
            '/files',// nova rota para os arquivos de fotos das casas
            express.static(path.resolve(__dirname, '..', 'uploads'))
          );
    }
    //metodos
    routes(){
        this.server.use(routes);
    }
}

//precisamos exportar a classe agora
//module.exports = new App().server;

export default new App().server; // esse tipo de exportação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de exportação 

// para rodar tem que ser com yarn sucrase-node src/nomeDoArquivo.js  no caso dessa aplicação yarn sucrase-node src/Server.js