import { Router } from 'express'; // esse tipo de importação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de importação
//import User from './app/models/User';// importamos o model para usarmos para teste

import authMiddleware from './app/middlewares/auth';
import UserController from './app/controllers/UserController';
import SessionController from './app/controllers/SessionController';
import TaskController from './app/controllers/TaskController';

const routes = new Router();

routes.post('/users', UserController.store);

routes.post('/sessions', SessionController.store);

// Todas rotas abaixo desse middleware precisa estar autenticado
routes.use(authMiddleware);


routes.put('/users', UserController.update);
routes.post('/tasks', TaskController.store);
routes.get('/tasks', TaskController.index);
routes.put('/tasks/:task_id', TaskController.update);
routes.delete('/tasks/:task_id', TaskController.delete);


/*
rota para teste
routes.get('/teste', async (req, res) => {
    //nao vamos criar um usuario aqui,vamos seguir o padrão MVC, fizemos para testar a API e o DATABASE
    const user = await User.create({
      name: 'Matheus',
      email: 'matheus@matheus.com',
      password_hash: '123123',
    });
  
    return res.json(user);
  });

*/

export default routes;// esse tipo de exportação só é possivel se instalarmos o sucrase(biblioteca) ela substitui o modo anterior de exportação 