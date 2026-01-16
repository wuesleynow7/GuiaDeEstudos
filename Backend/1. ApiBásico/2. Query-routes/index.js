const express = require('express');

const server = express();

// Query parms sao os paremetros que passamos nas rotas ex: ?nome=NodeJS
// Route parms exemplo: /curso/2
// Request body mandamos um objeto no corpo desse requisicao exe: = {nome: 'nodejs', tipo: 'backend'}

/*esse trecho é para testar os items acima
//rota que tras informações
server.get('/curso/:id',(req,res)=>{
   
   //  const nome = req.query.nome;
     const id = req.params.id;
  
   //  return res.json({curso:`aprendendo ${nome}`});// retorna pro fornt
     return res.json({curso:`curso ${id}`});// retorna pro fornt
}); 
*/

const cursos = ['node','js','react'];// testando insonimia

//rota que tras informações
server.get('/curso/:index',(req,res)=>{
    
   const { index } = req.params;

   return res.json(cursos[index]);// retorna pro fornt
}); 


server.listen(3000); //escuta a porta 3000