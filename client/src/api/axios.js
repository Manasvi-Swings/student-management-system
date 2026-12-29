import axios from 'axios';

// backend url comes from .env (VITE_API_URL), localhost is used if it is not set
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export default api;
