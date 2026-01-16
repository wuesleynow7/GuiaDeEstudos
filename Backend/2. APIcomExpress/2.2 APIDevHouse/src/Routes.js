//nao estamos importando o express com todas as funções, aqui queremos só a parte de roteamento
//const { Router } = require('express');

import { Router } from 'express'; // esse tipo de importação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de importação

// esses dois imports abaixo sao para as imagens 
import multer from 'multer';
import uploadConfig from './config/upload';

import SessionController from './controllers/SessionController';
import HouseController from './controllers/HouseController';
import DashboardController from './controllers/DashboardController';
import ReserveController from './controllers/ReserveController';


const routes = new Router();
const upload = multer(uploadConfig);
// Agora vamos fazer nossas rotas (CRUD)

/*
routes.get('/',(req,res)=>{
    return res.json({ ok: true }); //retorna para o frontend
});
essa parte foi melhorada para que a SessionController faça o tratamento das requisições e passa a ser assim:
*/
routes.post('/sessions',SessionController.store);//quando o usuário acessar rota sessions ela chamara a o metodo store da classe SessionController


//rotas do HouseController
routes.post('/houses',upload.single('thumbnail') ,HouseController.store); // se quisesse passar mais de uma foto seria upload.array()
//module.exports = routes; // temos que fazer isso para noss App.js possa importar
routes.get('/houses', HouseController.index);
routes.put('/houses/:house_id', upload.single('thumbnail'), HouseController.update);
routes.delete('/houses', HouseController.destroy);


//rotas do DashboardController
routes.get('/dashboard', DashboardController.show);

//rotas do ReserveController
routes.post('/houses/:house_id/reserve', ReserveController.store);//rota encaddeada, pois ja se subentende-se que ele quer fazer uma reserva house_id/reserve na casa com esse id
routes.get('/reserves', ReserveController.index);
routes.delete('/reserves/cancel', ReserveController.destroy);






export default routes;// esse tipo de exportação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de exportação 