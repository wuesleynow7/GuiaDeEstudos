import React, { Component } from "react";

class Mensagem extends Component {
  render() {
    return (
      <div>
        <h2>Olá, {this.props.nome}! Seja bem-vindo(a) ao React!</h2>
      </div>
    );
  }
}

export default Mensagem;
