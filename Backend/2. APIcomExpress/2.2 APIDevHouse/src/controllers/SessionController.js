//Classe responsavel por tratar as requisições

// Metodos: (index, show, update, store, destroy)

/*
index: listagem de sessões
show: Quando queremos listar uma unica sessão
update: quando queremos alguma sessão
destroy: quando queremos deletar uma sessao
*/

//depois de ter testado a classe no insonimia, vamos mandar para o banco de dados  um usuario
import User from "../models/User";// agora que temos ela, podemos criar, deletar, atualizar nosso usuário no banco de dados
import * as Yup from 'yup';//essa biblioteca melhora a validação de formulários, nao permitindo o cadastro se nao preencher os campos de forma correta



class SessionController{

    //dessa maneir que o metodo esta escrito ele nao irá criar um usuario no banco de dados, pois quando estamos uma requisição que pode demorar, estamso falando para o
    //banco de dados "cria esse usuário com esse email aqui", isso pode demorar para ele fazer esse processamento e dar uma resposta isso nos diz que temos uma parte assincrona
    //na nossa aplicação, entao precisamos usar no javascript o (await) isso faz com que ele espere a requisição ser concluida aí ele passa para proxima linha, e para usar o await 
    //precisamos informar que a função é assincrona


    async store(req,res){

        //criamos uma validação que exige que seja um email fornecido pelo usuário
        const schema = Yup.object().shape({
            email: Yup.string().email().required(), //verifica se esta no formato de email
        });
        //const email = req.body.email;// como temos email nessas email nessas posições podemos desconstrutir
        const { email } = req.body;

        //verificamos se o email foi fornecido corretamente
        if (!(await schema.isValid(req.body))) {//await pois é assincrono e pode levar um tempo essa validação
            return res.status(400).json({ error: 'falha na validação.'});
        }

        let user = await User.findOne({ email }); //procuramos no banco de dados se o usuário ja existe 

        if (!user) {
            //depois que pegamos o emais podemos criar um novo usuário
            user = await User.create({email});
        }
      
        //e agora mandamos esse novo usuario para o front caso ele ja exista
        return res.json(user);
    }





}
export default new SessionController();