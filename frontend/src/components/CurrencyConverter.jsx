import React from 'react';

const CurrencyConverter = ({ usdAmount, onAmountChange }) => {
  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">💱 Currency Converter</h5>
        <div className="row align-items-center">
          <div className="col-md-6">
            <label htmlFor="usd-amount" className="form-label">
              Enter USD Amount to Convert:
            </label>
            <input
              id="usd-amount"
              type="number"
              className="form-control"
              value={usdAmount}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>
          <div className="col-md-6">
            {usdAmount ? (
              <div className="alert alert-info mb-0">
                <small>
                  The converted amounts will appear next to each country's currency information.
                </small>
              </div>
            ) : (
              <div className="text-muted">
                <small>
                  Enter a USD amount to see conversions for all added countries.
                </small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;