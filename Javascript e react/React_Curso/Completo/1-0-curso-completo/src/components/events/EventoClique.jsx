import React, { Component } from "react";

class EventoClique extends Component {
  
  mostrarMensagem = () => {
    alert("Você clicou no botão! 🎉");
  }

  render() {
    return (
      <div>
        <h2>Exemplo de Evento</h2>
        <button onClick={this.mostrarMensagem}>Clique Aqui</button>
      </div>
    );
  }
}

export default EventoClique;
