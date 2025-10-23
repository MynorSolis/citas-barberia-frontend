<template>
  <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mx-auto max-w-7xl">
    <!-- Header con información principal -->
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-b border-gray-200">
      <div class="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
        <!-- Avatar -->
        <div class="flex-shrink-0 mx-auto md:mx-0">
          <div class="relative">
            <div class="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <span v-if="!barber.user.avatar" class="text-white text-xl sm:text-2xl font-bold">{{ barberInitials }}</span>
              <img v-else :src="barber.user.avatar" :alt="barber.user.name" class="w-full h-full rounded-full object-cover">
            </div>
            <div class="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 border-2 border-white rounded-full"></div>
          </div>
        </div>

        <!-- Información principal -->
        <div class="flex-1 w-full">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between">
            <div class="text-center md:text-left w-full">
              <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{{ barber.user.name }}</h1>
              <div class="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
                <span class="inline-flex items-center px-2 sm:px-3 py-1 bg-blue-100 text-blue-800 text-xs sm:text-sm font-medium rounded-full">
                  <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
                  </svg>
                  {{ barber.specialty }}
                </span>
                <span class="text-gray-600 flex items-center text-xs sm:text-sm">
                  <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {{ barber.experience }} años exp.
                </span>
              </div>
            </div>

            <!-- Calificación -->
            <div class="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-200 mt-4 md:mt-0 mx-auto md:mx-0">
              <div class="text-center">
                <div class="flex items-center justify-center mb-2">
                  <div class="flex items-center">
                    <svg v-for="star in 5" :key="star" 
                         :class="star <= Math.round(barber.rating || 0) ? 'text-amber-400' : 'text-gray-300'" 
                         class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  </div>
                </div>
                <p class="text-lg sm:text-xl font-bold text-gray-900 mb-1">{{ barber.rating || 'N/A' }}</p>
                <p class="text-xs sm:text-sm text-gray-600">{{ barber.ratingsCount || 0 }} calificaciones</p>
              </div>
            </div>
          </div>

          <!-- Estadísticas -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-4">
            <div class="text-center">
              <p class="text-base sm:text-lg font-bold text-gray-900">{{ barberStats.completedAppointments || 0 }}</p>
              <p class="text-xs sm:text-sm text-gray-600">Servicios</p>
            </div>
            <div class="text-center">
              <p class="text-base sm:text-lg font-bold text-gray-900">{{ barberStats.activeClients || 0 }}</p>
              <p class="text-xs sm:text-sm text-gray-600">Clientes</p>
            </div>
            <div class="text-center">
              <p class="text-base sm:text-lg font-bold text-gray-900">{{ barberStats.repeatClients || 0 }}</p>
              <p class="text-xs sm:text-sm text-gray-600">Frecuentes</p>
            </div>
            <div class="text-center">
              <p class="text-base sm:text-lg font-bold text-gray-900">{{ barberStats.satisfactionRate || '100%' }}</p>
              <p class="text-xs sm:text-sm text-gray-600">Satisfacción</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenido principal -->
    <div class="p-4 sm:p-6">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div class="lg:col-span-2 space-y-6">
          <!-- Descripción -->
          <div class="bg-gray-50 rounded-xl p-4 sm:p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-3">Sobre Mí</h3>
            <p class="text-gray-700 leading-relaxed text-sm sm:text-base">
              {{ barber.description || 'Barbero profesional dedicado a brindar el mejor servicio.' }}
            </p>
          </div>

          <!-- Especialidades -->
          <div class="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Mi Especialidad</h3>
            <div class="flex flex-wrap gap-2">
              <span class="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-100 text-blue-800 text-sm sm:text-base font-medium rounded-lg border border-blue-200">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                {{ barber.specialty }}
              </span>
            </div>
            <p class="text-sm text-gray-600 mt-3">
              Especializado en {{ barber.specialty.toLowerCase() }} con {{ barber.experience }} años de experiencia.
            </p>
          </div>

          <!-- Horario -->
          <div class="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Horario Disponible</h3>
            <div class="space-y-3">
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="font-medium text-gray-700 text-sm sm:text-base">Lunes - Viernes</span>
                <span class="text-gray-600 text-sm sm:text-base">{{ barber.workingHours?.start || '09:00' }} - {{ barber.workingHours?.end || '20:00' }}</span>
              </div>
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="font-medium text-gray-700 text-sm sm:text-base">Sábados</span>
                <span class="text-gray-600 text-sm sm:text-base">08:00 - 18:00</span>
              </div>
              <div class="flex justify-between items-center py-2">
                <span class="font-medium text-gray-700 text-sm sm:text-base">Domingos</span>
                <span class="text-gray-600 text-sm sm:text-base">10:00 - 16:00</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna derecha -->
        <div class="space-y-6">
          <!-- Botón de reserva -->
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6 text-center">
            <h3 class="text-lg font-semibold text-gray-900 mb-3">¿Listo para tu cita?</h3>
            <p class="text-gray-600 text-xs sm:text-sm mb-4">Reserva ahora y luce tu mejor estilo</p>
            <button 
              @click="$emit('book', barber)"
              class="w-full inline-flex items-center justify-center px-4 sm:px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg text-sm sm:text-base"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              Reservar Cita
            </button>
          </div>

          <!-- Contacto -->
          <div class="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Contacto</h3>
            <div class="space-y-3">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-medium text-gray-900">Teléfono</p>
                  <p class="text-sm text-gray-600 truncate">{{ barber.user.phone || 'No disponible' }}</p>
                </div>
              </div>
              
              <div class="flex items-center">
                <div class="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-medium text-gray-900">Email</p>
                  <p class="text-sm text-gray-600 truncate">{{ barber.user.email }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Estadísticas detalladas -->
          <div class="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Mi Desempeño</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Experiencia</span>
                <span class="text-sm font-semibold text-gray-900">{{ barber.experience }} años</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Servicios Completados</span>
                <span class="text-sm font-semibold text-gray-900">{{ barberStats.completedAppointments || 0 }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Clientes Satisfechos</span>
                <span class="text-sm font-semibold text-green-600">{{ barberStats.satisfactionRate || '100%' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Clientes Frecuentes</span>
                <span class="text-sm font-semibold text-blue-600">{{ barberStats.repeatClients || 0 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import StatsService from '../../services/stats'
import ServiceService from '../../services/services'

export default {
  name: 'BarberProfile',
  props: {
    barber: {
      type: Object,
      required: true,
      default: () => ({
        user: { name: '', email: '', phone: '', avatar: null },
        specialty: '',
        experience: 0,
        rating: 0,
        ratingsCount: 0,
        description: '',
        workingHours: {
          start: '09:00',
          end: '20:00'
        }
      })
    }
  },
  data() {
    return {
      barberStats: {
        completedAppointments: 0,
        activeClients: 0,
        repeatClients: 0,
        satisfactionRate: '100%',
        recentAppointments: 0
      },
      popularServices: [],
      loadingStats: false,
      loadingServices: false
    }
  },
  computed: {
    barberInitials() {
      if (!this.barber.user.name) return 'B'
      return this.barber.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    }
  },
  async mounted() {
    await this.loadBarberStats()
    await this.loadPopularServices()
  },
  methods: {
    async loadBarberStats() {
      this.loadingStats = true
      try {
        // Obtener estadísticas del barbero
        const response = await StatsService.getBarberDetailedStats(this.barber._id)
        if (response.data) {
          this.barberStats = {
            completedAppointments: response.data.completedAppointments || 0,
            activeClients: response.data.activeClients || 0,
            repeatClients: response.data.repeatClients || 0,
            satisfactionRate: response.data.satisfactionRate || '100%',
            recentAppointments: response.data.recentAppointments || 0
          }
        }
      } catch (error) {
        console.error('Error loading barber stats:', error)
        
        this.loadFallbackStats()
      } finally {
        this.loadingStats = false
      }
    },
    
    async loadPopularServices() {
      this.loadingServices = true
      try {
        // Obtener servicios populares
        const response = await ServiceService.getAll()
        if (response.data && response.data.length > 0) {
          this.popularServices = response.data
            .filter(service => service.available)
            .slice(0, 3)
            .map(service => ({
              _id: service._id,
              name: service.name,
              price: service.price,
              duration: service.duration
            }))
        }
      } catch (error) {
        console.error('Error loading popular services:', error)
        this.popularServices = []
      } finally {
        this.loadingServices = false
      }
    },
    
    loadFallbackStats() {
     
      this.barberStats = {
        completedAppointments: this.barber.completedAppointments || 0,
        activeClients: this.barber.activeClients || 0,
        repeatClients: this.barber.repeatClients || 0,
        satisfactionRate: this.barber.rating ? `${Math.round((this.barber.rating / 5) * 100)}%` : '100%',
        recentAppointments: 0
      }
    }
  },
  emits: ['book']
}
</script>