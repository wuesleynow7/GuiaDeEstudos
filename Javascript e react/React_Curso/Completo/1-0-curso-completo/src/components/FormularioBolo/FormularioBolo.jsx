import React, { Component } from "react";

class FormularioBolo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: "",
      sabor: ""
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    
    this.setState({
      [name]: value
    });
  }

  handleSubmit = (event) => {
    event.preventDefault(); // Evita que a página recarregue
    alert(`Nome: ${this.state.nome}\nSabor favorito: ${this.state.sabor}`);
    
    // Aqui você poderia enviar para uma API, LocalStorage etc.
  }

  render() {
    return (
      <div>
        <h2>Formulário do Bolo 🍰</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Nome:</label><br />
            <input 
              type="text" 
              name="nome"
              value={this.state.nome}
              onChange={this.handleChange}
            />
          </div>

          <div>
            <label>Sabor favorito:</label><br />
            <input 
              type="text" 
              name="sabor"
              value={this.state.sabor}
              onChange={this.handleChange}//onChange é quando sofrer uma mudança fazemos algo, chamar uma função, mudar um estado, etc
            />
          </div>

          <button type="submit">Enviar</button>
        </form>
      </div>
    );
  }
}

export default FormularioBolo;
