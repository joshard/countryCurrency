import axios from 'axios';
import { getExchangeRate } from './exchange.js';

export const getCountryInfo = async (req, res) => {
  try {
    const countryName = req.params.name;
    
    const countryResponse = await axios.get(
      `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
    );
    
    const country = countryResponse.data[0];
    const currencies = country.currencies || {};
    const currencyCodes = Object.keys(currencies);
    
    const currencyData = await Promise.all(
      currencyCodes.map(async (code) => {
        const exchangeRate = await getExchangeRate(code);
        return {
          code,
          name: currencies[code].name,
          symbol: currencies[code].symbol,
          exchangeRate
        };
      })
    );

    const result = {
      name: country.name.common,
      fullName: country.name.official,
      population: country.population,
      currencies: currencyData
    };

    res.json(result);
  } catch (error) {
    console.error('Country lookup error:', error.message);
    res.status(404).json({ error: 'Country not found' });
  }
};