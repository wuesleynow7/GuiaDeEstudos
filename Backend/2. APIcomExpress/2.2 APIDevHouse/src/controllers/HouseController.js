import House from '../models/House';
import User from '../models/User'; 
import * as Yup from 'yup';//essa biblioteca melhora a validação de formulários, nao permitindo o cadastro se nao preencher os campos de forma correta

class HouseController {

  //metodo para listar as casas que estao com status {true ou false}
  async index(req, res){
    const { status } = req.query;

    const houses = await House.find({ status });

    return res.json(houses);
  }

  //metodo para armazenar uma casa no banco de dados
  async store(req, res){

        //vamos fazer com que os campos do formulario sejam obrigatorios
        const Schema = Yup.object.shape({
          //aqui vai o que queremos validar
          description: Yup.string().required(),
          price: Yup.number().required(),
          location: Yup.string().required(),
          status: Yup.boolean().required(),
        });

        //precisamos dos dados que o usuario mandou da imagem para realizar o cadastro
        const { filename } = req.file;
        const { description, price, location, status } = req.body;
        const { user_id } = req.headers;
    
        //vamos fazer a verificação antes dele criar
        if (!(await Schema.isValid(req.body))) {//await pois é assincrono e pode levar um tempo essa validação
          return res.status(400).json({ error: 'falha na validação.' });
        }
         
        //vamos começar o cadastro, criamos uma variaval para receber a criação de uma tabela House 
        const house = await House.create({
          user: user_id,
          thumbnail: filename,
          description,// nao precisamos passar :description, pois é o mesmo nome que estams pegando em  const { description, price, location, status } = req.body; e na tabela
          price,
          location,
          status,
        });
    
        return res.json(house);//retornamos para o usuário os dados da casa recentemente criada
  }

  //metodo para atualizar um cadastro de casa
  async update(req, res){

    //primeiro pegamos os dados da casa
    const { filename } = req.file;
    const { house_id } = req.params;
    const { description, price, location, status } = req.body;
    const { user_id } = req.headers;


    const user = await User.findById(user_id);//buscamos o usuário com o id fornecido 
    const houses = await House.findById(house_id);//buscamos a casa com o id fornecido

    if(String(user._id) !== String(houses.user)){//verificamos se o id do usuário é diferente do id do usuário dono da casa
      return res.status(401).json({ error: 'Não autorizado.'});//401 status nao autorizado
    }

    await House.updateOne({ _id: house_id  }, {
      user: user_id,
      thumbnail: filename,
      description,
      price,
      location,
      status,
    });
    
    
    return res.send();
  }

  //metodo para apagar uma casa
  async destroy(req, res){

    //precisamos pegar o id da casa e usuário
    const { house_id } = req.body;
    const { user_id } = req.headers;

    const user = await User.findById(user_id);
    const houses = await House.findById(house_id);

    if(String(user._id) !== String(houses.user)){//verificamos se o id do usuário é diferente do id do usuário dono da casa
      return res.status(401).json({ error: 'Não autorizado.'});
    }

    await House.findByIdAndDelete({ _id: house_id});

    return res.json({message: "Excluida com sucesso!" });
  }
}

export default new HouseController();






