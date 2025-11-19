import React, { useState } from 'react';
import Login from './components/Login';
import CountrySearch from './components/CountrySearch';
import CountryList from './components/CountryList';
import CurrencyConverter from './components/CurrencyConverter';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [countries, setCountries] = useState([]);
  const [usdAmount, setUsdAmount] = useState('');

  const handleLogin = (userToken) => {
    setToken(userToken);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setToken('');
    setIsLoggedIn(false);
    setCountries([]);
  };

  const addCountry = (country) => {
    if (!countries.find(c => c.name === country.name)) {
      setCountries(prev => [...prev, country]);
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container">
          <span className="navbar-brand mb-0 h1">🌍 Country Currency Explorer</span>
          <button 
            onClick={handleLogout} 
            className="btn btn-outline-light btn-sm"
          >
            Logout
          </button>
        </div>
      </nav>
      
      <div className="container py-4">
        <div className="row">
          <div className="col-12">
            <CountrySearch token={token} onCountryAdd={addCountry} />
            <CurrencyConverter usdAmount={usdAmount} onAmountChange={setUsdAmount} />
            <CountryList countries={countries} usdAmount={usdAmount} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;