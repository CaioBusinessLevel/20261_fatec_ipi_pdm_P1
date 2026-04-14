import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <div className="container mt-4">
      <div className="row border rounded p-4 shadow-sm">
        <div className="col-12">
          <h1 className="display-5 text-center text-primary">Hello, Investimentos</h1>
          <p className="text-center text-muted">Ambiente configurado com sucesso!</p>
        </div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);