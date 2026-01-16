import React from "react";

function MeuComponente(props) {{/* passamos como argumento props para podermos usa-los depois de passarmos para o componente*/}
  return (
    <div>
      <h2>Olá, eu sou um componente React!</h2>
      <h2>bem vido {props.nome}</h2>
      <h3>idade {props.idade}</h3> {/* aqui usamos as pros que foi passada*/}
      <p>Este é um exemplo básico de um componente funcional.</p>
    </div>
  );
}

//sempre exportamos no final
export default MeuComponente;