import { useState } from 'react';
import './App.css'
import { Header } from './Header';


/*
Neste exemplo, quando digitamos no  campo nome ele renderiza varias vezes, pois a cada caractere ele muda o estado inicial de name que era vazio e renderiza, o problema esta nas renderizações desnecessárias e quando digitamos outro campo ele também esta renderizando o componente header, era para 
renderizar só o nome, pois é a unica propriedade que estamos passando para o header. Na documentação, o uso do { memo } permite que você pule a renderização de um componente quando seus props estão inalterados. usando o memo ele só renderizou o campo nome
*/


function App() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")


  return (
    <div className="container">

      <Header  name={name}/>

        <p>Name:</p>
        <input
          placeholder="Digite seu nome..."
          value={name}
          onChange={(evento)=> setName(evento.target.value)}
        />

        <br />

        <p>Email:</p>
        <input
          placeholder="Digite seu eamil..."
          value={email}
          onChange={(evento)=> setEmail(evento.target.value)}
        />

    </div>
  )
}

export default App
