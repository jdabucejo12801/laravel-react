import axios from 'axios';

const api = axios.create({
    baseURL: '/api'
});

api.interceptors.request.use((config) => {
    console.log('🌐 [Axios] Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        fullURL: `${config.baseURL}${config.url}`,
        data: config.data,
        headers: config.headers,
    });

    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('🔑 [Axios] Token attached to request');
        } else {
            console.log('⚠️ [Axios] No token found in localStorage');
        }
    }
    return config;
});

api.interceptors.response.use(
    (response) => {
        console.log('✅ [Axios] Response:', {
            status: response.status,
            statusText: response.statusText,
            url: response.config.url,
            data: response.data,
        });
        return response;
    },
    (error) => {
        console.error('❌ [Axios] Error:', {
            message: error.message,
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
            data: error.response?.data,
            fullError: error,
        });

        if (error.response?.status === 401 && typeof window !== 'undefined') {
            console.log('🚪 [Axios] 401 Unauthorized - Redirecting to login');
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            const currentPath = window.location.pathname;
            if (currentPath !== '/login' && currentPath !== '/register') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;