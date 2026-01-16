import React, { useState } from "react";

function ContadorDeBolos() {
  const [quantidade, setQuantidade] = useState(0); // quantidade = estado inicial (0), setQuantidade = função para mudar o estado

  return (
    <div>
      <h2>Bolos: {quantidade}</h2> {/* Mostra o valor atual de quantidade */}
      <button onClick={() => setQuantidade(quantidade + 1)}>Aumentar</button> {/* Aumenta o estado */}
      <button onClick={() => setQuantidade(quantidade - 1)}>Diminuir</button> {/* Diminui o estado */}
    </div>
  );
}

export default ContadorDeBolos;