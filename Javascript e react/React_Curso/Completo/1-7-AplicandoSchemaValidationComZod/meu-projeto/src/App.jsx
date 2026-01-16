import './App.css'
import { Header } from './Header';
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod' 


// nesse capítulo o objetivo é evitar renderização descenessária usando a biblioteca (schema validations) vamos fazer validação com zod

//vamos criar a validação
const schema = z.object({
  name: z.string().nonempty("o campo é obrigatorio"),
  email: z.string().email("digite um email valido").nonempty("o campo é obrigatorio"),
  username: z.string().min(3,"o campo deve ter pelo menos 3 caracteres").max(10,"o campo deve ter no maximo 10 caracteres").nonempty("o campo é obrigatorio"),
  telefone: z.string().refine((value) => /^\d{2} ?\d{9}$/.test(value),{//regex
    message: "digite um telefone valido no formato DD + 9 numeros."
  })
})


function App() {

  //agora vamos usar esse schema para validar o formulário
  const {register, handleSubmit, formState:{errors}} = useForm({
    resolver: zodResolver(schema)//ele vai validar com base no schema
  })


  function handleSave(data){
   console.log(data)
  }


  return (
    <div className="container">
      <h1>React</h1>
      <Header/>

      <form className="form" onSubmit={handleSubmit(handleSave)}>
        <input
          type="text"
          placeholder="Digite seu nome..."
          className="input"
          {...register("name")}//
          id="name"
        />
        {errors.name && <p className="error">{errors.name.message}</p>}

        <input
          type="text"
          placeholder="Digite seu email..."
          className="input"
          {...register("email")}//
          id="email"
         />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <input
          type="text"
          placeholder="Digite seu username..."
          className="input"  
          {...register("username")}
          id="username"   
        />
         {errors.username && <p className="error">{errors.username.message}</p>}
  
         <input
          type="text"
          placeholder="Digite seu telefone..."
          className="input"  
          {...register("telefone")}
          id="telefone"   
        />
         {errors.telefone && <p className="error">{errors.telefone.message}</p>}

        <button className="button" type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default App
