import axios from 'axios'
import store from '../store'


const API_URL = process.env.VUE_APP_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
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
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)


api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      config: {
        url: error.config?.url,
        method: error.config?.method
      }
    })


    const headerAuth =
      error?.config?.headers?.Authorization || error?.config?.headers?.authorization
    const hadToken = !!(store?.getters?.token || headerAuth || localStorage.getItem('token'))

    if (error.response && error.response.status === 401) {

      if (!hadToken) {
        console.warn('401 recibido en petición sin token. No se realiza logout automático.')
        return Promise.reject(error)
      }


      const currentPath = window.location.pathname
      if (currentPath !== '/login' && currentPath !== '/register') {
        store.dispatch('logout')
        window.location.href = '/login'
      }
    }

    if (error.response && error.response.status === 403) {
      console.warn('Access forbidden - insufficient permissions')
    }

    if (!error.response) {
      error.networkError = true
      error.message = 'Error de conexión - Verifica tu conexión a internet'
    }

    return Promise.reject(error)
  }
)

export default api