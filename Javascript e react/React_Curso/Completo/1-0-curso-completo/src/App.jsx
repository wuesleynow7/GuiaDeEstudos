import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React, { useState } from 'react'

import MeuComponente from './components/Props/MeuComponente'
import Bolo from './components/ComposicaoDeComponentes/Bolo'
import Recheio from './components/ComposicaoDeComponentes/Recheio'
import Mensagem from './components/Classes/Mensagem'
import Contador from './components/states/Contador'
import Temporizador from './components/CicloDeVidaDeUmComponente/Temporizador'
import EventoSaudacao from './components/events/EventoSaudacao'
import Index from './components/RenderizaçãoCondicional/Index'
import ListaDeBolos from './components/RenderizandoListas/ListaDeBolos'
import FormularioBolo from './components/FormularioBolo/FormularioBolo'
import ContadorDeBolos from './components/Hooks/ContadorDeBolos'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/routes/Pages/Dashboard';
import Perfil from './components/routes/Pages/Perfil';
import Configuracoes from './components/routes/Pages/Configuracoes';





function App() {
  const [mostrar, setMostrar] = useState(true)

  return (
    <>
  
      <div>
      <a href="https://vite.dev" target="_blank"><img src={viteLogo} className="logo" alt="Vite logo" /></a>
      <a href="https://react.dev" target="_blank"><img src={reactLogo} className="logo react" alt="React logo" /></a>





      <h1>Meu primeiro componente</h1>
      <MeuComponente/>  {/* Chamando o componente aqui */}

      <h1>Meu App com Props</h1>
      <MeuComponente nome="wuesley" idade="31"/> {/* props sao propriedades, atributos que colocamos no componente */}
      <Bolo sabor="chocolate"/>

      <h1>Meu App com Classe Component</h1>
      <Mensagem nome="Wuesley" />
      <Mensagem nome="Maria" />

      <h1>Exemplo com State (Classe)</h1>
      <Contador/>


      <h1>Exemplo de Ciclo de Vida</h1>
      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? "Ocultar" : "Mostrar"} Temporizador
      </button>

      {mostrar && <Temporizador />}

      <h1>Eventos em React</h1>
      <EventoSaudacao/>

      <h1>Renderização condicional</h1>
      <Index/>

      <h1>Minha Padaria</h1>
      <ListaDeBolos/>

      <h1>Bem-vindo à Fábrica de Bolos 🎂</h1>
      <FormularioBolo/>

      <h1>HOOKS</h1>
      <ContadorDeBolos/>

      <h1>ROTAS</h1>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route path="perfil" element={<Perfil />} />
          <Route path="configuracoes" element={<Configuracoes />} />
        </Route>
      </Routes>
    </BrowserRouter>



      </div>
     
    </>
  )
}

export default App

