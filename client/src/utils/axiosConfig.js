import axios from 'axios';

// Create axios instance with defaults
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});


const publicRoutes = [
  '/products',
  '/products/featured',
  '/products/new',
  '/products/compare',
  '/products/related'
];


const isPublicRoute = (url) => {
  return publicRoutes.some(route => url?.includes(route));
};




// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {

    if (isPublicRoute(config.url)) {
        console.log('🔓 Public route, no token added:', config.url);
        return config;
        }




    const userInfo = localStorage.getItem('userInfo')
      ? JSON.parse(localStorage.getItem('userInfo'))
      : null;
    
    if (userInfo?.token) {
      config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;