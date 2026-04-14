import React from 'react';

const CapturaDados = () => {
  return (
    <div className="card p-3 shadow-sm mt-3">
      <h3 className="text-center mb-4">Dados do Investimento</h3>
      
      {/* Campo: Valor Inicial */}
      <div className="mb-3">
        <label className="form-label">Valor inicial (R$)</label>
        <input type="number" className="form-control" placeholder="Ex: 1000" />
      </div>

      {/* Campo: Aporte Mensal */}
      <div className="mb-3">
        <label className="form-label">Aporte mensal (R$)</label>
        <input type="number" className="form-control" placeholder="Ex: 300" />
      </div>

      <div className="row">
        {/* Campo: Taxa de Juros */}
        <div className="col-md-6 mb-3">
          <label className="form-label">Taxa de juros (% ao mês)</label>
          <input type="number" className="form-control" placeholder="Ex: 0.85" />
        </div>

        {/* Campo: Período */}
        <div className="col-md-6 mb-3">
          <label className="form-label">Período (meses)</label>
          <input type="number" className="form-control" placeholder="Ex: 24" />
        </div>
      </div>

      {/* Botões do Requisito 2 */}
      <div className="d-flex justify-content-between mt-3">
        <button className="btn btn-primary w-50 me-1">Calcular</button>
        <button className="btn btn-outline-secondary w-50 ms-1">Limpar</button>
      </div>
    </div>
  );
};

export default CapturaDados;