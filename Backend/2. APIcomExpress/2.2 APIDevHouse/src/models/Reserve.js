import { Schema, model } from 'mongoose';

const ReserveSchema = new Schema({
  date: String,
  user: {//procuramos saber quem esta reservando a casa
    type: Schema.Types.ObjectId,
    ref: 'User'//referenciamos a tabela User
  },
  house:{
    type: Schema.Types.ObjectId,
    ref: 'House'//referenciamos a tabela House
  }
});

export default model('Reserve', ReserveSchema);