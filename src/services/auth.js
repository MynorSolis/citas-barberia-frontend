import api from './api'

const AuthService = {
  login: (credentials) => {
    return api.post('/auth/login', credentials)
  },
  
  register: (userData) => {
    return api.post('/auth/register', userData)
  },
  
  getProfile: () => {
    return api.get('/auth/profile')
  },
  

  updateProfile: (userData) => {
    return api.put('/auth/profile', userData)
  },
  
  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email })
  },
  
  resetPassword: (token, newPassword) => {
    return api.post('/auth/reset-password', { token, newPassword })
  },
  
  changePassword: (passwordData) => {
    return api.put('/auth/change-password', passwordData)
  }
}

export default AuthService