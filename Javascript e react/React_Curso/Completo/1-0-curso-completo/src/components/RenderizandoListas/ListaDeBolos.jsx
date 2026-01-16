import React, { Component } from "react";

class ListaDeBolos extends Component {
  constructor(props) {
    super(props);
    this.state = {//é um array de objetos
      bolos: [
        { id: 1, sabor: "Chocolate" },
        { id: 2, sabor: "Morango" },
        { id: 3, sabor: "Baunilha" }
      ]
    };
  }

  render() {
    return (
      <div>
        <h2>Lista de Bolos 🍰</h2>
        <ul>
          {this.state.bolos.map((bolo) => (//percorre esse array e retorna um <li> para cada item
            <li key={bolo.id}>Sabor: {bolo.sabor}</li>// é obrigatório — React usa isso para identificar cada item da lista de forma única
          ))}
        </ul>
      </div>
    );
  }
}

export default ListaDeBolos;
