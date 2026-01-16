import { Link, useNavigate } from "react-router-dom"
import { useRef } from "react"
import api from '../../services/api'



function Login(){
   
  const emailRef = useRef()
  const passwordRef = useRef()
  const navigate = useNavigate()
  
  async function handleSubmit(event){

    event.preventDefault()

    try {
    
    //aqui vamos enviar para o arquivo api.js com axios, toda vez que nos comunicamos com uma API chamamos de uma requisição assincrona, pois não sabemos quanto tempo ira demorar
   const {data: token } = await api.post('/login',{//temos que enviar para a api os dados dessa rota, só estou pegando o token do data para colocar no local storage, pois precisamos para navegar entre as paginas como se fosse um segurança mostrando o distintivo a cada porta
      email: emailRef.current.value,
      password: passwordRef.current.value
    })

    localStorage.setItem('token',token);
    
    //após logar será direcionado para a pagina listar usuários
    navigate('/listar-usuarios')
    
    } catch (error) {
      alert('senha ou email incorretos!',{error});
    }
  }


  return(

<div className="flex items-center justify-center min-h-screen bg-gray-100 ">
  <form className="flex flex-col items-center justify-center gap-4 border border-sky-500 rounded-xl px-8 m-8" onSubmit={handleSubmit}>

    <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">login</h2>
 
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
     Login
    </button>

    <Link
      to="/"
      className="text-indigo-700 hover:underline mt-4"
    >
      Não tem uma conta? Faça seu cadastro
    </Link>
  </form>
</div>

    )
}

export default Login