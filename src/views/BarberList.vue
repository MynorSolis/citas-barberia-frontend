<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Nuestros Barberos</h1>
            <p class="text-sm text-gray-600 mt-1">Encuentra al barbero perfecto para tu estilo</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input
                v-model="searchQuery"
                type="text"
                class="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Buscar barbero..."
              >
            </div>
            <select 
              v-model="specialtyFilter"
              class="block w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-lg"
            >
              <option value="">Todas las especialidades</option>
              <option v-for="specialty in specialties" :key="specialty" :value="specialty">
                {{ specialty }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p class="text-gray-600">Cargando barberos...</p>
        </div>
      </div>

      <!-- Contenido -->
      <div v-else>
        <!-- Empty State -->
        <div v-if="filteredBarbers.length === 0" class="text-center py-12">
          <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <h3 class="text-lg font-medium text-gray-900 mb-2">
            {{ barbers.length === 0 ? 'No hay barberos disponibles' : 'No se encontraron barberos' }}
          </h3>
          <p class="text-gray-600">
            {{ barbers.length === 0 ? 'Los barberos aparecerán aquí cuando se registren.' : 'Intenta con otros términos de búsqueda.' }}
          </p>
        </div>

        <!-- Barbero Grid -->
        <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div 
            v-for="barber in filteredBarbers" 
            :key="barber._id" 
            class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div class="p-6">
              <div class="flex items-center space-x-4 mb-4">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span class="text-white font-bold text-lg">{{ getBarberInitials(barber.user.name) }}</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h3 class="text-lg font-semibold text-gray-900 truncate">{{ barber.user.name }}</h3>
                  <p class="text-blue-600 font-medium truncate">{{ barber.specialty }}</p>
                  <div class="flex items-center mt-1">
                    <span class="text-sm text-gray-500">{{ barber.experience }} años exp.</span>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <div v-if="barber.rating" class="flex items-center space-x-2">
                  <div class="flex items-center">
                    <svg v-for="star in 5" :key="star" 
                         :class="star <= Math.round(barber.rating) ? 'text-amber-400' : 'text-gray-300'" 
                         class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  </div>
                  <span class="text-sm font-medium text-gray-900">{{ barber.rating }}/5</span>
                  <span class="text-sm text-gray-500">({{ barber.ratingsCount }})</span>
                </div>
                <div v-else class="text-sm text-gray-400">Sin calificaciones</div>
              </div>

              <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ barber.description }}</p>

              <div class="flex items-center justify-between">
                <div class="text-sm text-gray-500">
                  <span class="flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {{ barber.completedAppointments || 0 }} servicios completados
                  </span>
                </div>
                <button 
                  @click="openBookingModal(barber)"
                  class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reservar Modal -->
    <div v-if="isBookingModalVisible" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            Reservar cita con {{ selectedBarber.user.name }}
          </h3>
          <button @click="isBookingModalVisible = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <AppointmentForm 
            :barber="selectedBarber" 
            :services="services" 
            @submit="bookAppointment" 
            @cancel="isBookingModalVisible = false" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import BarberService from '../services/barbers'
import ServiceService from '../services/services'
import AppointmentService from '../services/appointments'
import AppointmentForm from '../components/appointments/AppointmentForm.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'BarberList',
  components: {
    AppointmentForm
  },
  data() {
    return {
      barbers: [],
      services: [],
      loading: false,
      isBookingModalVisible: false,
      selectedBarber: null,
      searchQuery: '',
      specialtyFilter: ''
    }
  },
  computed: {
    ...mapGetters(['isAuthenticated']),
    filteredBarbers() {
      let filtered = this.barbers

      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(barber => 
          barber.user.name.toLowerCase().includes(query) ||
          barber.specialty.toLowerCase().includes(query) ||
          barber.description.toLowerCase().includes(query)
        )
      }
      

      if (this.specialtyFilter) {
        filtered = filtered.filter(barber => barber.specialty === this.specialtyFilter)
      }
      
      return filtered
    },
    specialties() {
      return [...new Set(this.barbers.map(barber => barber.specialty))]
    }
  },
  async mounted() {
    await this.loadData()
  },
  methods: {
    async loadData() {
      this.loading = true
      try {
        const [barbersRes, servicesRes] = await Promise.all([
          BarberService.getAll(),
          ServiceService.getAll()
        ])
        this.barbers = barbersRes.data
        this.services = servicesRes.data
      } catch (error) {
        console.error('Error loading data:', error)
        this.showToast('error', 'Error al cargar los datos')
      } finally {
        this.loading = false
      }
    },
    
    openBookingModal(barber) {
      if (!this.isAuthenticated) {
        this.showToast('info', 'Por favor inicia sesión para reservar una cita')
        this.$router.push('/login')
        return
      }
      
      this.selectedBarber = barber
      this.isBookingModalVisible = true
    },
    
    async bookAppointment(appointmentData) {
          try {
            await AppointmentService.create(appointmentData)
            this.isBookingModalVisible = false
            await AlertService.appointmentCreated()

          } catch (error) {
            const errorMessage = this.getErrorMessage(error, 'Error al reservar cita')
            await AlertService.error(errorMessage)
          }
    },

    getBarberInitials(name) {
      if (!name) return 'B'
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },

    getErrorMessage(error, defaultMessage = 'Ha ocurrido un error') {
      if (!error) return defaultMessage
      
      return error.response?.data?.message || 
             error.response?.data?.error || 
             error.message || 
             defaultMessage
    },

    showToast(type, message) {
      if (this.$toast && typeof this.$toast[type] === 'function') {
        this.$toast[type](message)
      } else {
        console.log(`${type.toUpperCase()}: ${message}`)
      }
    }
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>