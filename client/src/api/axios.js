import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5500/api', // Point to gateway
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor: add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: handle 401s
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or unauthorized
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Normally trigger a redirect to login here, or let Zustand handle it via effect
        }
        return Promise.reject(error);
    }
);

export default api;
