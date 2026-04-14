import React from 'react';

const Historico = (props) => {
  return (
    <div className="mt-5">
      <h3 className="text-center mb-3">Histórico de Simulações</h3>
      <table className="table table-striped table-hover border">
        <thead className="table-dark">
          <tr>
            <th>Data</th>
            <th>Hora</th>
            <th>Valor Final</th>
          </tr>
        </thead>
        <tbody>
          {/* Usando o método map do vetor */}
          {props.simulacoes.map((item, index) => (
            <tr key={index}>
              <td>{item.data}</td>
              <td>{item.hora}</td>
              <td className="fw-bold">R$ {item.valorFinal.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {props.simulacoes.length === 0 && (
        <p className="text-center text-muted">Nenhuma simulação registrada.</p>
      )}
    </div>
  );
};

export default Historico;