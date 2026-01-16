import { Schema, model }from "mongoose"; // nao precisa importar todo o pack do mongoose

//campos da tabela usuário
const HouseSchema = new Schema({

    thumbnail: String, //nao vamos salvar a foto no banco, mas o caminho, por isso uma string será seu tipo
    description: String,
    price: Number,
    location: String,
    status: Boolean,
    user:{//precisamos saber o usuario que criou essa casa, emtao ciramos um objeto
        type: Schema.Types.ObjectId, 
        ref: 'User'
    }
},

{
    toJSON: {// coloca a virtuals no json
        virtuals: true
      }
}
);

// adicionamos a url da casa para depois adicionar no frontend
// quando criarmos uma nova casa ela nao sera registrada no banco de dados
HouseSchema.virtual('thumbnail_url').get(function(){
    return `http://localhost:3333/files/${this.thumbnail}`;
})


export default model('House',HouseSchema);