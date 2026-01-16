import express from 'express'
import publicRoutes from './routes/public/register.js' //podemos usar o nome que quisermos na hora de importar
import privateRoute from './routes/private/list-users.js'
import auth from './middlewares/auth.js'//nosso middleware será acionado antes de chegar a nossa rota
import cors from 'cors'//cors é uma ferramenta de segurança, quando vamos fazer a comunicação de um server com uma pagina, o server nao aceita qualquer pagina 

const app = express() // aqui é como se instanciacemos um objeto express
const port = 3000      


app.use(express.json())//vamos usar o json na nossa aplicação
app.use(cors())//habilitamos que qualquer um pode usar nossa aplicação, dentro do parametro podemos coloar a "white list(sao lista de sites que podem acessar nossa API)"

app.use('/', publicRoutes)
app.use('/', auth, privateRoute)//antes de ir para a rota passará pelo middleware



app.listen(port, () => console.log(`Servidor rodando na porta ${port}!`))










/*
como é um App de login temos rotas públicas e privadas, depois de cria-las vamos apenas importa-las no arquivo principal que é esse

Publicas:
  - cadastro e login

Privadas 
  - Listar usuários
  

//rotas basicas
app.get('/', (req, res) => {res.send('Hello World!')})

app.post('/',(req,res)=>{res.send('Criamos um usuário')})

app.put('/user',(req,res)=>{res.send('Atualizei os dados do usuário')})

app.delete('/user',(req,res)=>{res.send('Deletamos um usuário')})

//console.log("ola")

*/










