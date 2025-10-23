import api from './api'

const AppointmentService = {
  getAll: () => {
    return api.get('/appointments')
  },
  getUserAppointments: () => {
    return api.get('/appointments/my-appointments')
  },

  getMyBarberAppointments: () => {
    return api.get('/appointments/barber-appointments')
  },
  getBarberAppointments: (barberId) => {
    return api.get(`/appointments/barber/${barberId}`)
  },
  getById: (id) => {
    return api.get(`/appointments/${id}`)
  },
  create: (appointmentData) => {
    return api.post('/appointments', appointmentData)
  },
  update: (id, appointmentData) => {
    return api.put(`/appointments/${id}`, appointmentData)
  },
  cancel: (id) => {
    return api.patch(`/appointments/${id}/cancel`)
  },
  rate: (id, ratingData) => {
    return api.post(`/appointments/${id}/rate`, ratingData)
  },
  getByDate: (date) => {
    return api.get(`/appointments?date=${date}`)
  },
  getBarberAppointmentsByDate: (barberId, date) => {
    return api.get(`/appointments/barber/${barberId}?date=${date}`)
  }
}

export default AppointmentService