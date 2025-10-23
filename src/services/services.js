import api from './api'

const ServiceService = {
  getAll: () => {
    return api.get('/services')
  },
  getById: (id) => {
    return api.get(`/services/${id}`)
  },
  create: (serviceData) => {
    return api.post('/services', serviceData)
  },
  update: (id, serviceData) => {
    return api.put(`/services/${id}`, serviceData)
  },
  delete: (id) => {
    return api.delete(`/services/${id}`)
  }
}

export default ServiceService