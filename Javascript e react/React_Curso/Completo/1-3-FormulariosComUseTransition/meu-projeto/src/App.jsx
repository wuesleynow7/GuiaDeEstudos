import { useState } from 'react'
import { ButtonSubmit } from './button'
import './App.css'

function App() {
  const [message, setMessage] = useState("")


async function handleRegister(formData){

  //vamos simular um delay que estamos enviando para o banco de dados
  //o codigo vai esperar essa promisse acabar para dar continuidade a sequencia de codigos
  await new Promise(resolve => setTimeout(resolve,2500))//vai resolver ela depois que o setTimeout vai ser chamado depois de 2,5 segundos

  const nome = formData.get("nome")
  const tarefa = formData.get("tarefa")

  console.log(nome)
  console.log(tarefa)

  setMessage("bem vindo " + nome + " tarefa atual " + tarefa)
}



  return (
    <>
      <div>
        <h1>Form + Action</h1>

      <form action={handleRegister}>
        <input type="text" name="nome" placeholder='digite seu nome...' required /> <br />
        <input type="text" name="tarefa" placeholder='digite a tarefa...' required /> <br />
       
       <ButtonSubmit/>
      </form>

      <h2>{message}</h2>
      </div>
    </>
  )
}

export default App
