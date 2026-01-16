import express from 'express'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()
const router = express.Router()

//###################################### list = listar todos os ususarios ##################################################

router.get('/list-users', async(req, res)=>{
    try {

      //buscar usuários no banco de dados e trazer todas as infos deles exceto password
      const users = await prisma.user.findMany()

      res.status(200).json({ message: 'User list',users})
     
    } catch (error) {
      console.log(error)
      res.status(500).json({ message: 'User none found'})
    }
})

export default router;