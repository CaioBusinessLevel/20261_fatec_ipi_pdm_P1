import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import CapturaDados from './CapturaDados';

const App = () => {
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          {/* Título do Requisito 1 */}
          <h1 className="display-5 text-center mb-4">Simulador de Investimentos</h1>
          
          {/* Inserção do Componente do Requisito 2 */}
          <CapturaDados />
        </div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);