import axios from 'axios';
import { API_BASE_URL } from './config';

// Utility function to get the stored token
export const getAuthToken = (): string | null => {
    return localStorage.getItem('token') || sessionStorage.getItem('token')?.replace('Bearer ', '') || null;
};

// Utility function to check if user is authenticated
export const isAuthenticated = (): boolean => {
    const token = getAuthToken();
    return !!token;
};

// Create an axios instance with a base URL
export const api = axios.create({
    baseURL: API_BASE_URL
});

// Add request interceptor to add auth token
api.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Add response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401) {
            // Clear authentication data
            localStorage.removeItem('token');
            localStorage.removeItem('isAdmin');
            localStorage.removeItem('userEmail');
            sessionStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Utility function to clear authentication data on logout
export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userEmail');
    sessionStorage.removeItem('token');
    window.location.href = '/login';
}
