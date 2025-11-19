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
    <div className="search-section">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter country name (e.g., France, Germany, Japan)"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !query.trim()}>
          {loading ? 'Searching...' : 'Add Country'}
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default CountrySearch;