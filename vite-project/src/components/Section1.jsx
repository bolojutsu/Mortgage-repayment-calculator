import { useState } from "react"
function Section1({ onCalculate, onClear }) {
    const [amount, setAmount] = useState("");
    const [term, setTerm] = useState("");
    const [rate, setRate] = useState("");
    const [type, setType] = useState("repayment");

    const handleSubmit = (e) => {
        e.preventDefault();
        onCalculate(amount, term, rate, type);
    };

    const handleClear = (e) => {
        e.preventDefault();
        setAmount("");
        setTerm("");
        setRate("");
        setType("repayment");
        onClear();
    };

    return (
        <>
            <div className="section1-background">
                <div className="section1-header">
                    <h1>Mortgage Calculator</h1>
                    <a href="#" className="clear-all" onClick={handleClear}>Clear All</a>
                </div>
                <div className="main-form">
                    <form onSubmit={handleSubmit}>
                        <div className="Mortgage-Amount">
                            <label htmlFor="mortgage-amount">Mortgage Amount</label>
                            <div className="input-wrapper">
                                <span className="currency-symbol">£</span>
                                <input
                                    type="number"
                                    id="mortgage-amount"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="term-rate">
                            <div className="Mortgage-Term">
                                <label htmlFor="mortgage-term">Mortgage Term</label>
                                <div className="input-wrapper">
                                    <input
                                        type="number"
                                        id="mortgage-term"
                                        value={term}
                                        onChange={(e) => setTerm(e.target.value)}
                                        required
                                    />
                                    <span className="input-unit">years</span>
                                </div>
                            </div>
                            <div className="Interest-Rate">
                                <label htmlFor="interest-rate">Interest Rate</label>
                                <div className="input-wrapper">
                                    <input
                                        type="number"
                                        id="interest-rate"
                                        step="0.01"
                                        value={rate}
                                        onChange={(e) => setRate(e.target.value)}
                                        required
                                    />
                                    <span className="input-unit">%</span>
                                </div>
                            </div>
                        </div>
                        <div className="Mortgage-Type">
                            <label>Mortgage Type</label>
                            <div className="mortgage-type-options">
                                <button
                                    type="button"
                                    className={`mortgage-type-btn ${type === 'repayment' ? 'active' : ''}`}
                                    onClick={() => setType('repayment')}
                                >
                                    Repayment
                                </button>
                                <button
                                    type="button"
                                    className={`mortgage-type-btn ${type === 'interest-only' ? 'active' : ''}`}
                                    onClick={() => setType('interest-only')}
                                >
                                    Interest Only
                                </button>
                            </div>
                        </div>
                        <button type="submit" className="calculate-btn">
                            <img src="/assets/images/icon-calculator.svg" alt="calculator icon" />
                            Calculate Repayments
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Section1