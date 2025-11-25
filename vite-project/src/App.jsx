import { useState } from 'react'
import Section1 from './components/Section1.jsx'
import Section2 from './components/Section2.jsx'
import './index.css'
function App() {
  const [results, setResults] = useState({
    monthly: 0,
    total: 0,
    isCalculated: false
  });
  const calculateMortgage = (amount, term, rate, type) => {
    const prncipal = parseFloat(amount);
    const years = parseFloat(term);
    const annuelRate = parseFloat(rate);

    if (isNaN(prncipal) || isNaN(years) || isNaN(rate)) {
      return;
    }

    const intrestRate = (annuelRate / 100) / 12;
    const numMonths = years * 12;

    let monthlyPayment = 0;
    let totalRepayment = 0;

    if (type === 'repayment') {
      monthlyPayment = prncipal * ((intrestRate * Math.pow(1 + intrestRate, numMonths)) / (Math.pow(1 + intrestRate, numMonths) - 1));
      totalRepaymentRepayment = monthlyPayment * numMonths;
    } else if (type === ' intrest-only') {
      monthlyPayment = prncipal * intrestRate;
      totalRepayment = (monthlyPayment * numMonths) + prncipal;
    }
    setResults({
      monthly: monthlyPayment,
      total: totalRepayment,
      isCalculated: true
    });
  };
  const clearResults = () => {

    setResults({
      monthly: 0,
      total: 0,
      isCalculated: false
    })
  }
  return (
    <>
      <div className="main-background">
        <div className="calculator-container">
          <Section1 onCalculate={calculateMortgage} onClear={clearResults} />
          <Section2 results={results} />
        </div>
      </div>
    </>
  )
}

export default App
