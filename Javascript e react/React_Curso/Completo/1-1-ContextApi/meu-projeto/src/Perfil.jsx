// Perfil.jsx
import React, { useContext } from 'react';
import { UserContext } from './UserContext'; // Importa o contexto

function Perfil() {
  const usuario = useContext(UserContext); // Pega os dados do contexto

  return (
    <div>
      <h2>👤 Nome: {usuario.nome}</h2>
      <p>📅 Idade: {usuario.idade}</p>
    </div>
  );
}

export default Perfil;