import React from 'react';

const CurrencyConverter = ({ usdAmount, onAmountChange }) => {
  return (
    <div className="converter-section">
      <h2>Currency Converter</h2>
      <div className="converter">
        <label htmlFor="usd-amount">
          Enter USD Amount:
        </label>
        <input
          id="usd-amount"
          type="number"
          value={usdAmount}
          onChange={(e) => onAmountChange(e.target.value)}
          placeholder="0.00"
          min="0"
          step="0.01"
        />
      </div>
      {usdAmount && (
        <p className="converter-note">
          The converted amounts will appear next to each country's currency information.
        </p>
      )}
    </div>
  );
};

export default CurrencyConverter;