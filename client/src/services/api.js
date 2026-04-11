import axios from 'axios';

const api = axios.create({
  baseURL: 'https://footprint-logger-hm66.onrender.com/api',
});

// Add a request interceptor to include the auth token in all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
      config.headers['x-auth-token'] = token; // for compatibility with your backend
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;