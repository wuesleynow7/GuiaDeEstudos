//aqui vamos configurar qual é a database que estamos usando, senha, etc

module.exports = {
    dialect: 'mysql',
    host: 'localhost',
    username: 'mysql',
    password: 'admin',
    database: 'tasklist',
    define: {
      timestamps: true,
      underscored: true,
      underscoredAll: true,
    },
  };
  