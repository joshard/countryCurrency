import express from 'express';
import cors from 'cors';
import auth from './auth.js';
import rateLimit from './rateLimit.js';
import { getCountryInfo } from './services/countries.js';

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.post('/login', auth.login);
app.get('/country/:name', auth.authenticate, rateLimit, getCountryInfo);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));