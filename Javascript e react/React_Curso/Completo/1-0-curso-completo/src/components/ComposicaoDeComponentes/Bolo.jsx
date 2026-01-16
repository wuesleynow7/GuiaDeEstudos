import React from "react";
import Recheio from "./Recheio"; // importando o componente filho

function Bolo(props) {
  return (
    <div>
      <h2>Bolo feito com carinho!</h2>
      <Recheio sabor={props.sabor} /> {/* passando a prop para o componente filho */}
    </div>
  );
}

export default Bolo;
