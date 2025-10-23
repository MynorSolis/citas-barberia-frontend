import api from './api'

const BarberService = {
  getAll: () => {
    return api.get('/barbers')
  },
  getById: (id) => {
    return api.get(`/barbers/${id}`)
  },
  getAvailableSlots: (id, date) => {
    return api.get(`/barbers/${id}/available-slots?date=${date}`)
  },
  create: (barberData) => {
    return api.post('/barbers', barberData)
  },
  update: (id, barberData) => {
    return api.put(`/barbers/${id}`, barberData)
  },

  updateProfile: (barberData) => {
    return api.patch('/barbers/profile/me', barberData);
  },
  
  getMyProfile: () => {
    return api.get('/barbers/profile/me');
  }

}

export default BarberService