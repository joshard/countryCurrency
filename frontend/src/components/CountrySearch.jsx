import React, { useState } from 'react';
import { getCountry } from '../services/api';

const CountrySearch = ({ token, onCountryAdd }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const country = await getCountry(query, token);
      onCountryAdd(country);
      setQuery('');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to fetch country');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">🔍 Search Countries</h5>
        <form onSubmit={handleSearch}>
          <div className="row g-2">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter country name (e.g., France, Germany, Japan)"
                disabled={loading}
              />
            </div>
            <div className="col-md-4">
              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={loading || !query.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Searching...
                  </>
                ) : (
                  'Add Country'
                )}
              </button>
            </div>
          </div>
        </form>
        
        {error && (
          <div className="alert alert-danger mt-3 mb-0" role="alert">
            {error}
          </div>
        )}
        
        <div className="mt-2">
          <small className="text-muted">
            Full country name (e.g., "United States" instead of "USA")
          </small>
        </div>
      </div>
    </div>
  );
};

export default CountrySearch;