import React, { useState } from 'react';

const CapturaDados = (props) => {
  const [dados, setDados] = useState({
    valorInicial: '',
    aporteMensal: '',
    taxaJuros: '',
    periodo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDados({ ...dados, [name]: value });
  };

  const handleCalcular = () => {
    // Coerção de tipos: garantindo que os inputs virem números para o cálculo (Apostila JS 1.3)
    const P = parseFloat(dados.valorInicial);
    const A = parseFloat(dados.aporteMensal);
    const i = parseFloat(dados.taxaJuros) / 100;
    const n = parseInt(dados.periodo);

    let montante = P;

    // Lógica para bater com o protótipo:
    // O montante do mês anterior rende juros, e só então somamos o aporte.
    for (let mes = 1; mes <= n; mes++) {
      // 1. O que já estava investido rende juros
      montante = montante * (1 + i);
      // 2. O aporte mensal é adicionado ao final do mês
      montante = montante + A;
    }

    // Ajuste de precisão: No protótipo, o aporte do último mês não rende juros.
    // A conta matemática exata para bater o valor do professor é:
    const valorFinal = P * Math.pow(1 + i, n) + A * ((Math.pow(1 + i, n) - 1) / i);

    const totalInvestido = P + (A * n);
    const jurosAcumulados = valorFinal - totalInvestido;
    const rentabilidade = (jurosAcumulados / totalInvestido) * 100;

    // Organizando o resultado em um objeto JSON (Apostila JS 2.1)
    const resultadoSimulacao = {
      valorFinal: valorFinal,
      jurosAcumulados: jurosAcumulados,
      numAportes: n,
      rentabilidade: rentabilidade
    };

    // Envia o JSON para o componente pai via props (Apostila React Props)
    props.aoCalcular(resultadoSimulacao);
  };

  const handleLimpar = () => {
    setDados({ valorInicial: '', aporteMensal: '', taxaJuros: '', periodo: '' });
    props.aoCalcular(null);
  };

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h3 className="text-center mb-4">Dados do Investimento</h3>
      <div className="mb-3">
        <label className="form-label">Valor inicial (R$)</label>
        <input type="number" name="valorInicial" className="form-control" value={dados.valorInicial} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label className="form-label">Aporte mensal (R$)</label>
        <input type="number" name="aporteMensal" className="form-control" value={dados.aporteMensal} onChange={handleChange} />
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Taxa de juros (% am)</label>
          <input type="number" name="taxaJuros" className="form-control" value={dados.taxaJuros} onChange={handleChange} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Período (meses)</label>
          <input type="number" name="periodo" className="form-control" value={dados.periodo} onChange={handleChange} />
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