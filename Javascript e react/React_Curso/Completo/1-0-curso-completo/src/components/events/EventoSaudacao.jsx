//Exemplo 2: Evento com mudança de texto (com state)
import React, { Component } from "react";

class EventoSaudacao extends Component {
  constructor(props) {
    super(props);
    this.state = {
      texto: "Olá, visitante!"
    };
  }

  mudarTexto = () => {
    this.setState({
      texto: "Você clicou no botão! Bem-vindo(a) ao React! 🎉"
    });
  }

  render() {
    return (
      <div>
        <h2>{this.state.texto}</h2>
        <button onClick={this.mudarTexto}>Mudar Saudação</button>
      </div>
    );
  }
}

export default EventoSaudacao;
