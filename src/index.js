import React, { useState } from 'react'; // Adicionado useState
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import CapturaDados from './CapturaDados';
import ExibeDados from './ExibeDados'; // Requisito 3

const App = () => {
  // Estado para armazenar o objeto JSON do resultado 
  const [resultado, setResultado] = useState(null);

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <h1 className="display-5 text-center mb-4 text-primary">Simulador de Investimentos</h1>
          
          {/* Passa a função setResultado como prop para o filho */}
          <CapturaDados aoCalcular={(res) => setResultado(res)} />
          
          {/* O resultado é enviado para o componente de exibição via props */}
          <ExibeDados resultado={resultado} />
        </div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);