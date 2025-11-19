import React from 'react';

const CountryList = ({ countries, usdAmount }) => {
  if (countries.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          <div className="text-muted mb-3">
            <i className="fs-1">🌍</i>
          </div>
          <h5>No countries added yet</h5>
          <p className="text-muted">Search for a country to add it to your list</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="card-title mb-0">📋 Added Countries</h5>
          <span className="badge bg-primary">{countries.length} countries</span>
        </div>
        
        <div className="row g-4">
          {countries.map(country => (
            <div key={country.name} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-primary">{country.fullName}</h6>
                  <p className="card-text">
                    <small className="text-muted">
                      <strong>Population:</strong> {country.population.toLocaleString()}
                    </small>
                  </p>
                  
                  {country.currencies.length > 0 ? (
                    country.currencies.map(currency => (
                      <div key={currency.code} className="mt-3 pt-3 border-top">
                        <p className="mb-1">
                          <strong>Currency:</strong> {currency.name} ({currency.code})
                        </p>
                        <p className="mb-2">
                          <strong>Symbol:</strong> {currency.symbol}
                        </p>
                        {currency.exchangeRate && usdAmount && (
                          <p className="mb-0 text-success">
                            <strong>Conversion:</strong><br />
                            {usdAmount} USD = {' '}
                            <strong>{(usdAmount * currency.exchangeRate).toFixed(2)} {currency.code}</strong>
                          </p>
                        )}
                        {currency.exchangeRate === null && (
                          <p className="mb-0 text-warning">
                            <small>Exchange rate unavailable</small>
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="mt-3 pt-3 border-top">
                      <p className="text-muted mb-0">
                        <small>No currency information available</small>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CountryList;