import Sequelize, { Model } from 'sequelize';

class Task extends Model {
  static init(sequelize) {
    super.init(
      {
        task: Sequelize.STRING,
        check: Sequelize.BOOLEAN,
      },
      {
        sequelize,
      }
    );

    return this;
  }

  static associate(models) {//quais models estao associados
    this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });//belongsTo = pertence à, tarefa x pertence a usuário y
  }
}

export default Task;
