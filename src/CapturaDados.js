import React, { useState } from 'react';

const CapturaDados = () => {
  // Definimos o estado inicial como um objeto JSON (Apostila de JS)
  const [dados, setDados] = useState({
    valorInicial: '',
    aporteMensal: '',
    taxaJuros: '',
    periodo: ''
  });

  // Função para atualizar o estado conforme o usuário digita
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDados({ ...dados, [name]: value });
  };

  const handleCalcular = () => {
    // Aqui usaremos a lógica de cálculo na próxima etapa
    console.log("Dados capturados para cálculo:", dados);
    alert("Dados enviados! Verifique o console (F12).");
  };

  const handleLimpar = () => {
    setDados({ valorInicial: '', aporteMensal: '', taxaJuros: '', periodo: '' });
  };

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h3 className="text-center mb-4">Dados do Investimento</h3>
      
      <div className="mb-3">
        <label className="form-label">Valor inicial (R$)</label>
        <input 
          type="number" name="valorInicial" className="form-control" 
          value={dados.valorInicial} onChange={handleChange} 
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Aporte mensal (R$)</label>
        <input 
          type="number" name="aporteMensal" className="form-control" 
          value={dados.aporteMensal} onChange={handleChange}
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Taxa de juros (% am)</label>
          <input 
            type="number" name="taxaJuros" className="form-control" 
            value={dados.taxaJuros} onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Período (meses)</label>
          <input 
            type="number" name="periodo" className="form-control" 
            value={dados.periodo} onChange={handleChange}
          />
        </div>
      </div>

      <div className="d-flex justify-content-between mt-3">
        <button onClick={handleCalcular} className="btn btn-primary w-50 me-1">Calcular</button>
        <button onClick={handleLimpar} className="btn btn-outline-secondary w-50 ms-1">Limpar</button>
      </div>
    </div>
  );
};

export default CapturaDados;