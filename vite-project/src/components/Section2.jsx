function Section2({ results }) {
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-Gb', {
            style: 'currency',
            currency: 'GBP',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    };


    return (
        <>
            <div className="section2-background">
                <h2 className="results-title">Your results</h2>
                <p className="results-intro">
                    Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayments" again.
                </p>
                <div className="results-content">
                    <div className="result-item">
                        <label className="result-label">Your monthly repayments</label>
                        <div className="result-value monthly">
                            {results?.isCalculated ? formatCurrency(results.monthly) : "£0.00"}
                        </div>
                    </div>
                    <div className="result-item">
                        <label className="result-label">Total you'll repay over the term</label>
                        <div className="result-value total">
                            {results?.isCalculated ? formatCurrency(results.total) : "£0.00"}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Section2
