import axios from 'axios';

// Base URL for API
const API = axios.create({
  baseURL: 'http://localhost:5001/api',
});
console.log("API baseURL:", API.defaults.baseURL);

// Attach token automatically if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // get token directly
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
