import User from '../models/User';
import * as Yup from 'yup';




class UserController {

  async store(req, res) {
    //ao inves de mandarmos um campo de cada do cadastro, mandamos todo ele dentro do req.body

    //vamos criar nosso schema
    const schema = Yup.object().shape({
      name: Yup.string().required(),
      email: Yup.string()
        .email()
        .required(),
      passwrod: Yup.string()
        .required()
        .min(6),
    });

    if (!(await schema.isValid(req.body))) {
      return res.status(400).json({ error: 'Falha na validação.' });
    }

    const userExists = await User.findOne({// estamos buscando se existe um usuario com o email que ele esta tentando cadastrar
      where: { email: req.body.email },
    });

    if (userExists) {//depois verificamos se o usuário ja existe
      return res.status(400).json({ error: 'Usuario já existe.' });
    }

    const { id, name, email } = await User.create(req.body);//usamos a desconstrução para nao mandarmos todas as infos do usuário como senha por exemplo

    return res.json({//aqui criamos um objeto para devolver apenas essas infos ao front-end
      id,
      name,
      email,
    });
  }

  //atualizar o cadastro de um usuário
  async update(req, res) {

    //criando schema
    const schema = Yup.object().shape({
      name: Yup.string(),
      email: Yup.string().email(),
      oldPassword: Yup.string().min(6),
      password: Yup.string()
        .min(6)
        .when('oldPassword', (oldPassword, field) =>
          oldPassword ? field.required() : field
        ),
      confirmPassword: Yup.string().when('password', (password, field) =>
        password ? field.required().oneOf([Yup.ref('password')]) : field
      ),
    });

    if (!(await schema.isValid(req.body))) {
      return res.status(400).json({ error: 'Falha na validação.' });
    }


    const { email, oldPassword } = req.body;//pegamos as infos dos dados antigos

    const user = await User.findByPk(req.userId);//procuramos no database

    if (email !== user.email) {// verificamos se o email diferente ele quer mudar
      const userExists = await User.findOne({
        where: { email },
      });

      if (userExists) {//se o email existir 
        return res.status(400).json({ error: 'Usuario já existe.' });
      }
    }

    if (oldPassword && !(await user.checkPassword(oldPassword))) {//verificamos se a senha que o usuario esta mandando é a mesma que ta no database
      return res.status(401).json({ error: 'Senha incorreta.' });
    }

    //se ele passou na verificação, podemos realizar o cadastro 
    const { id, name } = await user.update(req.body);

    return res.json({//retorna para o frontend
      id,
      name,
      email,
    });
  }


}

export default new UserController();
