import React from 'react';

const CountryList = ({ countries, usdAmount }) => {
  if (countries.length === 0) {
    return (
      <div className="empty-state">
        <p>No countries added yet. Search for a country to add it to the list.</p>
      </div>
    );
  }

  return (
    <div className="country-list">
      <h2>Added Countries ({countries.length})</h2>
      <div className="countries-grid">
        {countries.map(country => (
          <div key={country.name} className="country-card">
            <h3>{country.fullName}</h3>
            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
            
            {country.currencies.length > 0 ? (
              country.currencies.map(currency => (
                <div key={currency.code} className="currency-info">
                  <p><strong>Currency:</strong> {currency.name} ({currency.code})</p>
                  <p><strong>Symbol:</strong> {currency.symbol}</p>
                  {currency.exchangeRate && usdAmount && (
                    <p className="conversion">
                      <strong>Conversion:</strong> {usdAmount} USD = {' '}
                      {(usdAmount * currency.exchangeRate).toFixed(2)} {currency.code}
                    </p>
                  )}
                  {currency.exchangeRate === null && (
                    <p className="conversion-error">Exchange rate unavailable</p>
                  )}
                </div>
              ))
            ) : (
              <p>No currency information available</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryList;