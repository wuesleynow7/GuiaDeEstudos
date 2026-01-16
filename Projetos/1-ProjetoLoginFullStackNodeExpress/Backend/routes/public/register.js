import express from 'express'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()
const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET

//###################################### register = cadastro ##################################################


router.post('/register', async (req, res) => {

  try {

    const user = req.body// pegamos os dados do usuário {name,email,password}

    //encryptamos a senha do usuário
    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(user.password, salt)

    await prisma.user.create({
      data: { name: user.name, email: user.email, password: hashPassword }// agora inserimos os dados na tabela usuario
    })

    res.status(201).json(user)// devolvemos os dados para o front

  } catch (error) {
      res.status(500).json({ message: 'error in server, to try again'})
  }
})


//###################################### Rota -> Login, temos que usar o token JWT ##################################################

router.post('/login', async(req,res) => {
    
  try {
   //precisamos guardar o email e a senha 
   const userInfo = req.body

   //precisamos buscar no banco de dados se esse usuário existe ou nao, onde o exista um usuário com email que seja igual ao userInfo enviado no body
   const user = await prisma.user.findUnique({where:{email: userInfo.email}})

   //se o usuario nao existir
   if(!user){ 
   return res.status(404).json({ message: 'User not found'})
   }

   //agora vamos verificar se a senha digitada pelo usuário é a mesma que esta no banco de dados
   const isMatch = await bcrypt.compare(userInfo.password, user.password)

   if(!isMatch){
    return res.status(400).json({ message: 'password invalid'})
   }

   //gerar o token JWT e mandando para o usuário guardar
   const token = jwt.sign({id: user.id}, JWT_SECRET,{expiresIn: '1d'})//o token expira em 1 minuto


   res.status(200).json(token) //essa linha é só para ver no isonimia, pois qualquer parte que envolva criptografia nao será mostrada no insonimia

  } catch (error) {
     res.status(500).json({ message: 'error in server, to try again'})
  }

})


export default router;