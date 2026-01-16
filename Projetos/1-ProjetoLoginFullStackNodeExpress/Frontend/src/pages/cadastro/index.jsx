import { Link } from "react-router-dom"
import { useRef } from "react"
import api from '../../services/api'



function Cadastro(){
   
  const nameRef = useRef()
  const emailRef = useRef()
  const passwordRef = useRef()
  
  
  async function handleSubmit(event){

    event.preventDefault()

    try {
    
    //aqui vamos enviar para o arquivo api.js com axios, toda vez que nos comunicamos com uma API chamamos de uma requisição assincrona, pois não sabemos quanto tempo ira demorar
    await api.post('/register',{//temos que enviar para a api os dados dessa rota
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value
    })

    alert('User regiter sucess!');
    
    } catch (error) {
      alert('Error in regiter user!',{error});
    }
  }




  return(

<div className="flex items-center justify-center min-h-screen bg-gray-100">

  <div className="bg-white p-8 border border-gray-300 rounded-lg shadow-lg max-w-2xl w-full">
    <form className="flex flex-col items-center justify-center gap-4" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Cadastro</h2>

      <input
        ref={nameRef}
        type="text"
        placeholder="Nome"
        className="w-full px-3 py-2 border border-sky-500 rounded-xl focus:outline-none"
      />
      <input
        ref={emailRef}
        type="email"
        placeholder="Email"
        className="w-full px-3 py-2 border border-sky-500 rounded-xl focus:outline-none"
      />
      <input
        ref={passwordRef}
        type="password"
        placeholder="Senha"
        className="w-full px-3 py-2 border border-sky-500 rounded-xl focus:outline-none"
      />
      <button
        className="w-1/2 text-white py-3 bg-sky-500 border border-sky-500 rounded-xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-emerald-400"
      >
        Cadastrar-se
      </button>

      <Link
        to="/login"
        className="text-indigo-700 hover:underline mt-4"
      >
        Já tem uma conta? Faça login
      </Link>
    </form>
  </div>
</div>









    )
}

export default Cadastro