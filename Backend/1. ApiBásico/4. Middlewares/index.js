const express = require('express');

const server = express();

// Query parms sao os paremetros que passamos nas rotas ex: ?nome=NodeJS
// Route parms exemplo: /curso/2
// Request body mandamos um objeto no corpo desse requisicao exe: = {nome: 'nodejs', tipo: 'backend'}

const cursos = ['node','js','react'];// testando insonimia



/*
Middlewares, sao filtros, verificadores das requisisções

ao decorrer de sua aplicação voce usara muito isso, middlewares é todo tipo de função que esta
entre o pedido da requisição e a resposta final para o frontend

*/

// desse jeito que esta, a requisição nao funciona, ele passou pelo midlleware independente da rota
// entao ele é GLOBAL só que ele bloqueou nossas requisições e para soluciona-las colocamos next
// midlleware age como se fosse um debug, ou ele funciona como verificação
server.use((req,res,next)=>{
  console.log(`URL CHAMADA: ${req.url}`);
  return next();
});

// midlleware age como se fosse um debug, ou ele funciona como verificação se o usuários esta 
// mandando o que é pedido
function checkCurso(req,res,next){ //agora vamos usar no crud, no post mais precisamente para ver se o usuario fez o certo
  if (!req.body.name) {
    return res.status(400).json({error: "nome do curso é obrigatorio"})
  }
  else{
    return next();
  }
}

function checkIndexCurso(req,res,next){
  
  const curso = cursos[req.params.index];//buscamos um curso no vetor
  if (!curso) {
    return res.status(400).json({error: "curso não existe"});
  }

  req.curso = curso;//pega o nome do curso para exibilo depois

  return next();
}





// ###### CRUD(CREATE, READ, UPDATE, DELETE)

// READ - metodo (get) de listar todos os cursos 
server.get('/cursos',(req,res)=>{

    return res.json(cursos);// retorna pro fornt
});

//rota que tras informações de um curso especifico
server.get('/curso/:index',checkIndexCurso,(req,res)=>{
    
  // const { index } = req.params; // nessa linha estavamos buscando do req parms qual curso é 

   return res.json(req.curso);// retorna pro fornt
}); 



// CREATE metodo (post)
server.use(express.json());// isso permite enviar uma estrutura json

server.post('/cursos',checkCurso,(req,res)=>{

const {name} = req.body;
cursos.push(name);
return res.json(cursos);// retorna pro fornt
});



// UPDATE metodo (put) atualizando um curso
server.use(express.json());
server.put('/cursos/:index', checkCurso, checkIndexCurso, (req,res)=>{//temos que mandar o index para o vetor 

  const { index } = req.params; // Corrigido aqui
  const { name } = req.body;//mandamos o nome do curso que queremos substituir

  cursos[index] = name;

  return res.json(cursos);
});



// DELETE metodo (delete) apagando um curso
server.delete('/cursos/:index',checkIndexCurso,(req,res)=>{

  const { index } = req.params;
  cursos.splice(index,1);
  return res.json(cursos);// pode-se mostrar uma mensagem de que foi deletado 

});


server.listen(3000); //escuta a porta 3000

