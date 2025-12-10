import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    api.post('/api/auth/register', data),
};

// Car API
export const carAPI = {
  getAll: () => api.get('/api/cars'),
  getById: (id: number) => api.get(`/api/cars/${id}`),
  create: (data: FormData) => api.post('/api/cars', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: number, data: Partial<Car>) => api.put(`/api/cars/${id}`, data),
  delete: (id: number) => api.delete(`/api/cars/${id}`),
  uploadImage: (id: number, file: FormData) =>
    api.post(`/api/cars/upload/${id}`, file, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Rental API
export const rentalAPI = {
  getAll: () => api.get('/api/rentals'),
  getById: (id: number) => api.get(`/api/rentals/${id}`),
  getByUser: (userId: number) => api.get(`/api/rentals/user/${userId}`),
  create: (data: { car_id: number; start_date: string; end_date: string }) =>
    api.post('/api/rentals', data),
  approve: (id: number) => api.put(`/api/rentals/${id}/approve`),
  complete: (id: number) => api.put(`/api/rentals/${id}/complete`),
  cancel: (id: number) => api.put(`/api/rentals/${id}/cancel`),
};

// Payment API
export const paymentAPI = {
  getAll: () => api.get('/api/payments'),
  getByRental: (rentalId: number) => api.get(`/api/payments/rental/${rentalId}`),
  create: (data: { rental_id: number; amount: number }) =>
    api.post('/api/payments', data),
};

// Fine API
export const fineAPI = {
  getAll: () => api.get('/api/fines'),
  getByRental: (rentalId: number) => api.get(`/api/fines/rental/${rentalId}`),
  create: (data: { rental_id: number; late_days: number; damage?: boolean; scratch?: boolean }) =>
    api.post('/api/fines', data),
};

// Types
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'petugas' | 'peminjam';
}

export interface Car {
  id: number;
  name: string;
  brand: string;
  plate_number: string;
  price_per_day: number;
  image_url?: string;
  status: 'available' | 'rented' | 'maintenance';
}

export interface Rental {
  id: number;
  user_id: number;
  car_id: number;
  start_date: string;
  end_date: string;
  status: 'pending' | 'approved' | 'ongoing' | 'completed' | 'cancelled';
  total_price: number;
  car?: Car;
  user?: User;
}

export interface Payment {
  id: number;
  rental_id: number;
  amount: number;
  method: string;
  pay_date: string;
  status: string;
}

export interface Fine {
  id: number;
  rental_id: number;
  days_late: number;
  late_fee: number;
  total_fine: number;
  amount: number; // This might be redundant with total_fine in backend logic, but checking usage
  damage: boolean;
  scratch: boolean;
}

export default api;
