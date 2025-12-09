import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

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
    api.post('/auth/login', { email, password }),
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    api.post('/auth/register', data),
};

// Car API
export const carAPI = {
  getAll: () => api.get('/car'),
  getById: (id: number) => api.get(`/car/${id}`),
  create: (data: FormData) => api.post('/car', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: number, data: Partial<Car>) => api.put(`/car/${id}`, data),
  delete: (id: number) => api.delete(`/car/${id}`),
  uploadImage: (id: number, file: FormData) => 
    api.post(`/car/upload/${id}`, file, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Rental API
export const rentalAPI = {
  getAll: () => api.get('/rental'),
  getById: (id: number) => api.get(`/rental/${id}`),
  getByUser: (userId: number) => api.get(`/rental/user/${userId}`),
  create: (data: { carId: number; startDate: string; endDate: string }) =>
    api.post('/rental', data),
  approve: (id: number) => api.put(`/rental/${id}/approve`),
  complete: (id: number) => api.put(`/rental/${id}/complete`),
  cancel: (id: number) => api.put(`/rental/${id}/cancel`),
};

// Payment API
export const paymentAPI = {
  getAll: () => api.get('/payment'),
  getByRental: (rentalId: number) => api.get(`/payment/rental/${rentalId}`),
  create: (data: { rentalId: number; amount: number; method: string }) =>
    api.post('/payment', data),
};

// Fine API
export const fineAPI = {
  getAll: () => api.get('/fine'),
  getByRental: (rentalId: number) => api.get(`/fine/rental/${rentalId}`),
  create: (data: { rentalId: number; daysLate: number; amount: number; damage?: boolean; scratch?: boolean }) =>
    api.post('/fine', data),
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
  plateNumber: string;
  pricePerDay: number;
  imageUrl?: string;
  status: 'available' | 'rented' | 'maintenance';
}

export interface Rental {
  id: number;
  userId: number;
  carId: number;
  startDate: string;
  endDate: string;
  status: 'pending' | 'approved' | 'ongoing' | 'completed' | 'cancelled';
  totalPrice: number;
  car?: Car;
  user?: User;
}

export interface Payment {
  id: number;
  rentalId: number;
  amount: number;
  method: string;
  paidAt: string;
}

export interface Fine {
  id: number;
  rentalId: number;
  daysLate: number;
  amount: number;
  damage: boolean;
  scratch: boolean;
}

export default api;
