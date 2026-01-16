const express = require('express');

const server = express();

// Query parms sao os paremetros que passamos nas rotas ex: ?nome=NodeJS
// Route parms exemplo: /curso/2
// Request body mandamos um objeto no corpo desse requisicao exe: = {nome: 'nodejs', tipo: 'backend'}

const cursos = ['node','js','react'];// testando insonimia




// ###### CRUD(CREATE, READ, UPDATE, DELETE)

// READ - metodo (get) de listar todos os cursos 
server.get('/cursos',(req,res)=>{

    return res.json(cursos);// retorna pro fornt
});

//rota que tras informações de um curso especifico
server.get('/curso/:index',(req,res)=>{
    
   const { index } = req.params;

   return res.json(cursos[index]);// retorna pro fornt
}); 



// CREATE metodo (post)
server.use(express.json());// isso permite enviar uma estrutura json

server.post('/cursos',(req,res)=>{

const {name} = req.body;
cursos.push(name);
return res.json(cursos);// retorna pro fornt
});



// UPDATE metodo (put) atualizando um curso
server.use(express.json());
server.put('/cursos/:index',(req,res)=>{//temos que mandar o index para o vetor 

  const { index } = req.params; // Corrigido aqui
  const { name } = req.body;//mandamos o nome do curso que queremos substituir

  cursos[index] = name;

  return res.json(cursos);
});



// DELETE metodo (delete) apagando um curso
server.delete('/cursos/:index',(req,res)=>{

  const { index } = req.params;
  cursos.splice(index,1);
  return res.json(cursos);// pode-se mostrar uma mensagem de que foi deletado 

});


server.listen(3000); //escuta a porta 3000