// a axios instance 
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    timeout: 10000, // Request timeout
});

api.interceptors.request.use(
    (config) => {
        config.headers = config.headers ?? {};
        const token = localStorage.getItem('auth_token'); // match AuthContext storage key
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        const isFormData = config.data instanceof FormData;
        if (!isFormData && !config.headers['Content-Type']) {
            config.headers['Content-Type'] = 'application/json';
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Optional: Add response interceptors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle errors globally, e.g., redirect to login on 401
        if (error.response && error.response.status === 401) {
            // console.log('Unauthorized, redirecting to login...');
            // window.location.href = '/login'; // Example: redirect to login page
        }
        return Promise.reject(error);
    }
);

export default api;
