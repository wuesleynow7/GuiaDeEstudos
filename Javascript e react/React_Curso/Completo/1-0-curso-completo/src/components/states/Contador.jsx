import React, { Component } from "react";

class Contador extends Component {
  // Construtor para definir o estado inicial
  constructor(props) {
    super(props); //para poder usar tudo do componente pai
    this.state = {
      numero: 0 //esse é o valor do estado inicial
    };
  }

  // Método para incrementar o número
  aumentar = () => {
    this.setState({//setState altera o estado
      numero: this.state.numero + 1 //passamos a atualização
    });
  }

  render() {
    return (
      <div>
        <h2>Contador: {this.state.numero}</h2>{/* aqui estamos acessando a propriedade o numero do estate da classe contador*/}
        <button onClick={this.aumentar}>Aumentar</button> {/* aqui estamos acessando o metodo aumentar da classe contador, que aumenta o numero do estate*/}
      </div>
    );
  }
}

export default Contador;
