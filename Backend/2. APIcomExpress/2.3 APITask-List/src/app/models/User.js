import Sequelize, { Model } from 'sequelize';
import bcrypt from 'bcryptjs';


class User extends Model {
  static init(sequelize) {
    super.init(// esse super esta chamando o metodo init da classe Model
      {
        //esse priemeiro objeto tera os campos que o usuário de fato mandará 
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
      },
      {
        sequelize,
      }
    );
    this.addHook('beforeSave', async user => {//antes de salvarmos/criarmos um usuario ele vai chamar esse hook, essa função anonima
      if (user.password) {
        user.password_hash = await bcrypt.hash(user.password, 8);// passamos a senha que queremos criptografar e a força da criptografia 8 rounds
      }
    });

    return this;//retornamos para ele sempre chamar o init
  }
  
  //metodo para verificar a senha do usuario
  checkPassword(password) {
    return bcrypt.compare(password, this.password_hash);
  }
}

export default User;
