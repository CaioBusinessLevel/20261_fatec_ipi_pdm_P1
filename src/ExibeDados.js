import React from 'react';

const ExibeDados = (props) => {
  // Se não houver resultado ainda, não exibe nada
  if (!props.resultado) return null;

  return (
    <div className="card mt-3 border-primary shadow-sm">
      <div className="card-header bg-primary text-white text-center">
        Resultados da Simulação
      </div>
      <div className="card-body">
        <div className="row text-center">
          <div className="col-md-6 mb-3">
            <h5>Valor final acumulado</h5>
            <p className="fs-4 fw-bold text-success">
              R$ {props.resultado.valorFinal.toFixed(2)}
            </p>
          </div>
          <div className="col-md-6 mb-3">
            <h5>Juros acumulados</h5>
            <p className="fs-4">R$ {props.resultado.jurosAcumulados.toFixed(2)}</p>
          </div>
          <div className="col-md-6">
            <h5>Nº de aportes</h5>
            <p className="fs-4">{props.resultado.numAportes}</p>
          </div>
          <div className="col-md-6">
            <h5>Rentabilidade</h5>
            <p className="fs-4 text-info">{props.resultado.rentabilidade.toFixed(2)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExibeDados;