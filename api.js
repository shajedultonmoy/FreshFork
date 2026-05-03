import axios from 'axios';

const api = axios.create({
    // Point this to your backend server URL
    baseURL: 'http://localhost:5000/api',
});

// Request interceptor to automatically include the JWT token in headers
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;