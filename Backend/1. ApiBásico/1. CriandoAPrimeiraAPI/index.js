const express = require('express');

// toda API possui metodos HTTP: GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS, ...
// o método http indica qual é o tipo de operaçao esta sendo feita:
// GET - serve para retornar dados
// POST - significa que e estamos criando uma rota para criar algo (ex: criar um usuário, registro, categoria, produto, etc)
// PUT - para atualizar algo (ex: nome, senha, foto)
// DELETE - para apagar uma informação
// PATCH - para alteração específica em um campo de um recurso (ex: usuário aceitar ou não receber notificações)
// HEAD - para cors e segurança
// OPTIONS - para cors e segurança

// # informações que podemos transicionar entre o front-end e a API 
// quando a interface for chamar algumas das rotas da aplicação ela pode enviar uma das quatro informaçãos ou até varias delas juntas 

// (request body) corpo da requisição - geralmente usado em requisições do tipo POST e PUT que é basicamente as informações do formulário, 
// entao geralmente quando faço uma atualização ou criação de um registro isso esta associado a um formulário, entao ele envia os dados para edição ou criação (nome,quantidade,etc)

// (search parms/ query parms) paramentros de busca - são parametros que enviamos na URL geralmente para fazer filtragem ou busca ou paginação dentro de uma listagem de dados
// geralmente usados em rotas do tipo GET (ex: 'http://localhost:3333/users?name=Diego') usamos o ? e passamos o parametro. Os parametros de busca sao opcionais dificilmente sao
// obrigatórios 

// (Route parms) parametros de rota - servem especificamente para identificação de recursos, geralmente sao utilizados em mérodos DELETE ou PATH ou até GET. fazer um operação em 
// um unico registro (ex: usando o metodo DELETE para deletar o usuário com id = 5, esses parametros não são nomeados,  'http://localhost:3333/users/5')

// (Headers) cabeçalho - geralmente sao usado para transicionar imformações do contexto da requisição. Ex: estamos cadastrando um usuário e o backend precisa devolver uma mensagem 
// de erro para o usuário caso o email ja exista, essa mensagem pode vir em português caso ele esteja no Brasil ou em outro idioma caso esteja em outro país. Então headers sao 
// informações que são mais fixas que ajudam a contextualizar o back-end, para que o back-end saiba informações sobre quem ta fazendo a requisição (ex: informações de autenticação
// localização do usuário, idioma, timezone, fuso horário)
 

const server = express();

server.listen(3000); //escuta a porta 3000

//rota que tras informações
server.get('/curso',(req,res)=>{
   
   //req - representa os dados da requisição, aplicação, exemplo: Query Params, Route Params ou os dados do body que queremos trazer
   //res - representa uma resposta ao frontend que é o que foi feito a baixo
   //return res.send('hello world'); // retorna pro fornt

   //em uma aplicação vamos usar o json
   return res.json({user:'hello world'});// retorna pro fornt
}); 