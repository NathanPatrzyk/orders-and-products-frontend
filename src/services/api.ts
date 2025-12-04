import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

const publicUrls = ['/auth', '/pedido'];

const isPublicUrl = (url: string | undefined): boolean => {
  if (!url) return false;

  return publicUrls.some((publicUrl) => url.includes(publicUrl));
};

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    const isPublic = isPublicUrl(config.url);

    if (token && !isPublic) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default API;
