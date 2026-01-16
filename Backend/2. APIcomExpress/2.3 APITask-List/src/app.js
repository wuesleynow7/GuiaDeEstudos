import express from 'express'; 
import routes from './Routes';

import './database';//importando nosso banco de dados 

class App {
    //construtor
    constructor() {
        
        this.server = express();

        this.middlewares();
        this.routes();
        
    }


    //metodos
    middlewares(){

        this.server.use(express.json()); //avisamos para o express que vamos utilizar o json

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