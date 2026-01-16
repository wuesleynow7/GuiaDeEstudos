import React, { Component } from "react";

class Index extends Component {
  constructor(props) {
    super(props);
    this.state = {
      logado: false
    };
  }

  alternarLogin = () => {
    this.setState((prevState) => ({
      logado: !prevState.logado
    }));
  }

  render() {
    let mensagem;

    if (this.state.logado) {
      mensagem = <p>Seja bem-vindo(a), usuário! 👋</p>;
    } else {
      mensagem = <p>Por favor, faça login. 🔐</p>;
    }

    return (
      <div>
        <h2>Renderização Condicional</h2>
        {mensagem}
        <button onClick={this.alternarLogin}>
          {this.state.logado ? "Logout" : "Login"}
        </button>
      </div>
    );
  }
}

export default Index;
