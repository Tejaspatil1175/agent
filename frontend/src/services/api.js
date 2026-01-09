import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const authAPI = {
  googleLogin: (credential) => api.post('/auth/google', { credential }),
  getProfile: () => api.get('/auth/profile'),
}

export const walletAPI = {
  connectWallet: (address) => api.post('/wallet/connect', { address }),
  getBalance: (address) => api.get(`/wallet/balance/${address}`),
  getTransactions: (address) => api.get(`/wallet/transactions/${address}`),
}

export const paywallAPI = {
  create: (data) => api.post('/paywall/create', data),
  getAll: () => api.get('/paywall/all'),
  getById: (id) => api.get(`/paywall/${id}`),
  process: (id, data) => api.post(`/paywall/${id}/process`, data),
  delete: (id) => api.delete(`/paywall/${id}`),
}

export const agentAPI = {
  create: (data) => api.post('/agent/create', data),
  getAll: () => api.get('/agent/all'),
  getById: (id) => api.get(`/agent/${id}`),
  executePayment: (id, data) => api.post(`/agent/${id}/execute`, data),
  getLogs: (id) => api.get(`/agent/${id}/logs`),
}

export const escrowAPI = {
  create: (data) => api.post('/escrow/create', data),
  getAll: () => api.get('/escrow/all'),
  getById: (id) => api.get(`/escrow/${id}`),
  release: (id) => api.post(`/escrow/${id}/release`),
  refund: (id) => api.post(`/escrow/${id}/refund`),
}

export const invoiceAPI = {
  create: (data) => api.post('/invoice/create', data),
  getAll: () => api.get('/invoice/all'),
  getById: (id) => api.get(`/invoice/${id}`),
  markPaid: (id) => api.post(`/invoice/${id}/mark-paid`),
}

export default api
