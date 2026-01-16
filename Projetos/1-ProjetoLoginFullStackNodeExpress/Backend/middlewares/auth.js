//antes da requisição ir para o destino dela, a rota, passará por aqui, no nosso caso vamos verificar se o token é valido, ou seja comparar com o que foi enviado ao usuario
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET

const auth = (req, res, next) =>{

  //receber o token pela requisicao 
  const token = req.headers.authorization

  //verificamos se o token existe e foi enviado
  if (!token) {
    return res.status(401).json({ message: 'Acesso Negado'})
  }

  try {

    //comparar o token enviado
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET)//token.replace('Bearer ', '') tudo isso é para tirar o bearer e o espaço e deixar apenas o token
    
    req.userId = decoded.id
    console.log(decoded)

    //enviar a resposta e next        
    next()

  } catch (error) {
    return res.status(401).json({ message: 'token invalid'})
  }

}

export default auth