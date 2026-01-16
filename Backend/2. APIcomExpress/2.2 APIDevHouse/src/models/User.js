import { Schema, model }from "mongoose"; // nao precisa importar todo o pack do mongoose

//campos da tabela usuário
const UserSchema = new Schema({

    email: String,
    //nome: String,
    //idade: Number,

});

export default model('User',UserSchema);