import React, { Component } from "react";

class Temporizador extends Component {
  constructor(props) {
    super(props);
    this.state = {
      segundos: 0
    };
    console.log("constructor()");
  }

  // Quando o componente aparece na tela
  componentDidMount() {
    console.log("componentDidMount()");
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        segundos: prevState.segundos + 1
      }));
    }, 1000);
  }

  // Quando o componente atualiza
  componentDidUpdate() {
    console.log("componentDidUpdate()");
  }

  // Quando o componente vai sair da tela
  componentWillUnmount() {
    console.log("componentWillUnmount()");
    clearInterval(this.timer); // limpa o intervalo
  }

  render() {
    return (
      <div>
        <h2>Tempo: {this.state.segundos} segundos</h2>
      </div>
    );
  }
}

export default Temporizador;
