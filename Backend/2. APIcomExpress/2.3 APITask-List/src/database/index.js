import Sequelize from 'sequelize';
import databaseConfig from '../config/database';

import User from '../app/models/User'; // temos o model user 
import Task from '../app/models/Task';

const models = [User];//criamos um array, pois podemos adicionar varios models

class Database {
  constructor() {
    this.init();// sempre que invoca o metodo inita ao iniciar o database
  }

  init() {

    this.connection = new Sequelize(databaseConfig);//ele faz a conexão com o banco de dados com os models da nossa aplicação

    models
      .map(model => model.init(this.connection))//vai percorrer o array pegando o model atual e carregando ele com o banco de dados
      .map(model => model.associate && model.associate(this.connection.models));// percorro todo o array models e vejo se tem um associado 

  }
}

export default new Database();
