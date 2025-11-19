import React, { useState } from 'react';
import Login from './components/Login';
import CountrySearch from './components/CountrySearch';
import CountryList from './components/CountryList';
import CurrencyConverter from './components/currencyConverter';
import './App.css';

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
    <div className="app">
      <header className="app-header">
        <h1>Country Currency Explorer</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      
      <div className="app-content">
        <CountrySearch token={token} onCountryAdd={addCountry} />
        <CurrencyConverter usdAmount={usdAmount} onAmountChange={setUsdAmount} />
        <CountryList countries={countries} usdAmount={usdAmount} />
      </div>
    </div>
  );
}

export default App;