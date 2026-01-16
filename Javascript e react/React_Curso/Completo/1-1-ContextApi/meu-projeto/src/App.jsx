import Assets from './Assets/context.png'
import './App.css'
import React from 'react';
import { UserContext } from './UserContext'; // importando o contexto
import Perfil from './Perfil'; // componente que vai usar o contexto

function App() {
  const usuario = { nome: 'Wuesley', idade: 32 };

  return (
    <>
      <div>
        <img src={Assets} className="logo" />
      </div>

      <UserContext.Provider value={usuario}>
      <div>
        <h1>🌟 CONTEXT API</h1>
        <Perfil /> {/* Aqui o contexto estará disponível */}
      </div>
    </UserContext.Provider>
    </>
  )
}

export default App
