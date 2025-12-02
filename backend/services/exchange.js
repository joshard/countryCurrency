import axios from 'axios';
// const FIXER_API_KEY = process.env.FIXER_API_KEY;
const FIXER_API_KEY="87497f708948c6378845fde202b85a6c";

export const getExchangeRate = async (currencyCode) => {
  if (!FIXER_API_KEY) {
    console.warn('Fixer.io API key not set, using mock data');
    return Math.random() * 2 + 0.5; // incase no api found
  }

  try {
    const response = await axios.get(
      `http://data.fixer.io/api/latest?access_key=${FIXER_API_KEY}&base=EUR&symbols=USD,${currencyCode}`
    );
    
    const rates = response.data.rates;
    const usdToCurrency = rates[currencyCode] / rates.USD;
    return usdToCurrency;
  } catch (error) {
    console.error('Exchange rate error:', error.message);
    return null;
  }
};