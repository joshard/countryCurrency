import axios from 'axios';

const API_BASE = 'http://localhost:3000';

export const login = async (username, password) => {
  const response = await axios.post(`${API_BASE}/login`, {
    username,
    password
  });
  return response.data.token;
};

export const getCountry = async (name, token) => {
  const response = await axios.get(`${API_BASE}/country/${name}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};