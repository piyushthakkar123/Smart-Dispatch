import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('smartDispatchUser') || 'null');
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
    config.headers['x-role'] = user.role;
  }
  return config;
});

export default api;
