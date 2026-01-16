module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.createTable('users', {//vai criar uma tabela de usuários 
      id: {//campo ID
        type: Sequelize.INTEGER,// o tipo do ID é inteiro
        allowNull: false,// nao pode ser falso
        autoIncrement: true,// vai autoincrementar, ex: usuário 1, usuario 2, etc.
        primaryKey: true,// e será a chave primaria o ID
      },
      name: {// campo NAME
        type: Sequelize.STRING,
        allowNull: false,// NAO pode se cadastrar sem um nome
      },
      email: {// campo EMAIL
        type: Sequelize.STRING,
        allowNull: false,// NAO pode se cadastrar sem um email
        unique: true,// só pode ter um UNICO email
      },
      password_hash: {// usamos hash, pois nao vamos armazenar a senha diretamente no banco de dados, vamos criptografar e salvar o hash no banco e na hora de logar a gente descriptografa
        type: Sequelize.STRING,
        allowNull: false,// NAO pode se cadastrar sem uma senha
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  down: queryInterface => {
    return queryInterface.dropTable('users');
  },
};
