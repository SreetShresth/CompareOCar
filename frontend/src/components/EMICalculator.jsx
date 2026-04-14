import React, { useState, useEffect } from 'react';

const EMICalculator = ({ carPrice }) => {
  const [loanAmount, setLoanAmount] = useState(carPrice * 0.8);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(5);
  const [emi, setEmi] = useState(0);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, tenure]);

  const calculateEMI = () => {
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    const emiValue = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(Math.round(emiValue));
  };

  return (
    <div className="emi-calculator">
      <h3>EMI Calculator</h3>
      <div className="calc-row">
        <label>Loan Amount ($): {loanAmount.toLocaleString()}</label>
        <input 
          type="range" 
          min={carPrice * 0.1} 
          max={carPrice} 
          step="1000"
          value={loanAmount} 
          onChange={(e) => setLoanAmount(Number(e.target.value))} 
        />
      </div>
      <div className="calc-row">
        <label>Interest Rate (%): {interestRate}</label>
        <input 
          type="range" 
          min="5" 
          max="20" 
          step="0.1"
          value={interestRate} 
          onChange={(e) => setInterestRate(Number(e.target.value))} 
        />
      </div>
      <div className="calc-row">
        <label>Tenure (Years): {tenure}</label>
        <input 
          type="range" 
          min="1" 
          max="10" 
          value={tenure} 
          onChange={(e) => setTenure(Number(e.target.value))} 
        />
      </div>
      <div className="emi-result">
        <p>Estimated Monthly EMI</p>
        <h2>${emi.toLocaleString()}</h2>
      </div>
    </div>
  );
};

export default EMICalculator;
