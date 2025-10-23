import api from './api'

const StatsService = {
  getBarberStats: (barberId) => {
    return api.get(`/stats/barber/${barberId}`)
  },
  getAdminStats: () => {
    return api.get('/stats/admin')
  },
  getClientStats: () => {
    return api.get('/stats/client')
  },
  getUserStats: () => {
    return api.get('/stats/user')
  },

  getBarberPerformance: (barberId) => {
    return api.get(`/stats/barber/${barberId}/performance`)
  },
  getBarberDetailedStats: (barberId) => {
    return api.get(`/stats/barber/${barberId}/detailed`);
  },
}

export default StatsService