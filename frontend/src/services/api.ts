import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-token')
      window.location.href = '/my-account'
    }
    return Promise.reject(error)
  }
)

// Authentication API
export const authAPI = {
  register: async (email: string, password: string, name?: string) => {
    const { data } = await api.post('/auth/register', { email, password, name })
    return data
  },

  login: async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  adminLogin: async (username: string, password: string) => {
    const { data } = await api.post('/auth/admin-login', { username, password })
    return data
  },

  getProfile: async () => {
    const { data } = await api.get('/auth/me')
    return data
  },

  updateProfile: async (updates: any) => {
    const { data } = await api.put('/auth/profile', updates)
    return data
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const { data } = await api.put('/auth/password', { currentPassword, newPassword })
    return data
  },

  activateMembership: async () => {
    const { data } = await api.post('/auth/membership')
    return data
  },
}

// Products API
export const productsAPI = {
  getAll: async (params?: any) => {
    const { data } = await api.get('/products', { params })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/products/${id}`)
    return data
  },

  create: async (product: any) => {
    const { data } = await api.post('/products', product)
    return data
  },

  update: async (id: string, updates: any) => {
    const { data } = await api.put(`/products/${id}`, updates)
    return data
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },

  getNewArrivals: async () => {
    const { data } = await api.get('/products/new')
    return data
  },

  getHotItems: async () => {
    const { data } = await api.get('/products/hot')
    return data
  },
}

// Orders API
export const ordersAPI = {
  getAll: async () => {
    const { data } = await api.get('/orders')
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/orders/${id}`)
    return data
  },

  create: async (order: any) => {
    const { data } = await api.post('/orders', order)
    return data
  },

  updateStatus: async (id: string, status: string) => {
    const { data } = await api.put(`/orders/${id}/status`, { status })
    return data
  },

  confirmPayment: async (id: string) => {
    const { data } = await api.put(`/orders/${id}/payment`)
    return data
  },
}

// Settings API
export const settingsAPI = {
  get: async () => {
    const { data } = await api.get('/settings')
    return data
  },

  updateDeliveryRate: async (deliveryRate: number) => {
    const { data } = await api.put('/settings/delivery', { deliveryRate })
    return data
  },

  updateFeaturedDeal: async (featuredDealId: string) => {
    const { data } = await api.put('/settings/featured', { featuredDealId })
    return data
  },
}

export default api