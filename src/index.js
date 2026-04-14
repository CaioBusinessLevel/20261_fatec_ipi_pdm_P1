import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import CapturaDados from './CapturaDados';
import ExibeDados from './ExibeDados';
import Historico from './Historico'; // Importando o novo componente

const App = () => {
  const [resultado, setResultado] = useState(null);
  const [historico, setHistorico] = useState([]); // Vetor para o histórico

  const tratarCalculo = (novoResultado) => {
    setResultado(novoResultado);
    
    if (novoResultado) {
      // Criando objeto com data/hora usando a classe Date 
      const novaEntrada = {
        valorFinal: novoResultado.valorFinal,
        data: new Date().toLocaleDateString(),
        hora: new Date().toLocaleTimeString()
      };
      // Adicionando ao início do vetor 
      setHistorico([novaEntrada, ...historico]);
    }
  };

  return (
    <div className="container mt-4 pb-5">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <h1 className="display-5 text-center mb-4 text-primary">Simulador de Investimentos</h1>
          <CapturaDados aoCalcular={tratarCalculo} />
          <ExibeDados resultado={resultado} />
          <Historico simulacoes={historico} />
        </div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);