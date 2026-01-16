import House from '../models/House';

class DashboardController{

  async show(req, res){ //mostrar as casas cadastradas que o usuário tem

    const { user_id } = req.headers;

    const houses = await House.find({ user: user_id })//busca todas as casas onde a propriedade usar tem user_id
    
    return res.json(houses);
  }

}

export default new DashboardController();