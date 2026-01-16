import { useRef } from 'react'
import './App.css'
import { Header } from './Header';


/*

# nesse capítulo o objetivo é evitar renderização descenessária usando (useRef)

## 1 - a primeira estratégia sem usar biblioteca nenhuma, podemos usar o hook do useref, ou seja atrelar cada input cada item a uma referencia e não ao onchange como estava no arquivo inicial. Não estamos usando a técnica controled que é toda vez que disparamos o onChange pegamos o valor e salvamos no useState. Agora estamos usando a técnica de referencia que é chamada de uncontroled, não é controlado toda vez que você digita ele não atrelamos uma referencia e quando quisermos acessar o valor acessamos a referencia.currnt.value

*/

function App() {

  //estados
  //const [name, setName] = useState("")
  //const [email, setEmail] = useState("")
  //const [username, setUsername] = useState("")
  //const [description, setDescription] = useState("")
  //const [type, setType] = useState("user")//unico estado com estado inicial


  // ================ priemira estratégia para evitar renderização desnecessaria
  const nameRef = useRef(null);

  // ================ como agora nao estamos renderizando toda vez agora podemos eleminar os estados
  const emailRef = useRef(null);
  const usernameRef = useRef(null);
  const descriptionRef = useRef(null);
  const typeRef = useRef("user")


  function handleSave(e){
    e.preventDefault();

    console.log({
      name: nameRef.current?.value,
      email: emailRef.current?.value,
      username: usernameRef.current?.value,
      description: descriptionRef.current?.value,
      type: typeRef.current?.value,
    })
  }


  return (
    <div className="container">
      <h1>React</h1>
      <Header/>

      <form className="form" onSubmit={handleSave}>
        <input
          type="text"
         // value={name}
         // onChange={ (event) => setName(event.target.value) }
          placeholder="Digite seu nome..."
          className="input"
          ref={nameRef}//dessa maneira nao sofre renderizações
        />

        <input
          type="text"
         // value={email}
         // onChange={ (event) => setEmail(event.target.value) }
          placeholder="Digite seu email..."
          className="input"
          ref={emailRef}
        />

        <input
          type="text"
        //  value={username}
        //  onChange={ (event) => setUsername(event.target.value) }
          placeholder="Digite seu username..."
          className="input"
          ref={usernameRef}
        />

        <textarea
          type="text"
        //  value={description}
        //  onChange={ (event) => setDescription(event.target.value) }
          placeholder="Digite sua descriçao..."
          className="input"
          ref={descriptionRef}
        ></textarea>


        <select  
          className="select"
        //  value={type}
        //  onChange={e => setType(e.target.value)}
        ref={typeRef}
        >
          <option value="user">user</option>
          <option value="admin">admin</option>
          
        </select>


        <button className="button" type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default App
