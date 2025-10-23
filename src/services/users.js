import api from './api'

const UserService = {

  getAll: () => {
    return api.get('/users')
  },
  

  getById: (id) => {
    return api.get(`/users/${id}`)
  },
  
  update: (id, userData) => {
    return api.put(`/users/${id}`, userData)
  },
  
  updateRole: (id, role) => {
    return api.patch(`/users/${id}/role`, { role })
  },
  
  delete: (id) => {
    return api.delete(`/users/${id}`)
  },
  
  getStats: () => {
    return api.get('/users/stats')
  }
}

export default UserService