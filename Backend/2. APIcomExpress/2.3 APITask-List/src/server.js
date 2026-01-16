//basicamente vamos configurar o servidor

//const app = require('./App');

import app from './app'; // esse tipo de importação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de importação

app.listen(3333); //vamos rodar na porta 3333, pois o forntend (react) roda na porta 3000 e é para nao dar conflito caso queria combinar os dois 

 