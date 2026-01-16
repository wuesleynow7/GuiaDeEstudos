import express from 'express'

const app = express()
app.use(express.json())










app.listen({port:3000}).then(() => {
  console.log(`🚀 Server ready at: http://localhost:3000`)
})