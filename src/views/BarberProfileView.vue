<template>
  <div class="min-h-screen bg-gray-50 py-4">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="mb-6" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2 text-sm">
          <li>
            <router-link to="/barbers" class="text-gray-500 hover:text-gray-700 transition-colors">
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
              Barberos
            </router-link>
          </li>
          <li class="text-gray-400">/</li>
          <li class="text-gray-900 font-medium">{{ barber?.user.name || 'Perfil' }}</li>
        </ol>
      </nav>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p class="text-gray-600">Cargando perfil del barbero...</p>
        </div>
      </div>
      
      <!-- Perfil del Barbero -->
      <div v-else-if="barber">
        <BarberProfile :barber="barber" @book="openBookingModal" />
      </div>
      
      <!-- Error State -->
      <div v-else class="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <svg class="mx-auto h-16 w-16 text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No se pudo cargar el perfil</h3>
        <p class="text-gray-600 mb-6">El perfil del barbero no está disponible en este momento.</p>
        <router-link 
          to="/barbers" 
          class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Volver a Barberos
        </router-link>
      </div>
    </div>

    <!-- Modal de Reserva -->
    <div v-if="isBookingModalVisible" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
      <div class="relative bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <!-- Header del Modal -->
        <div class="sticky top-0 bg-white z-10 border-b border-gray-200 px-6 py-4">
          <div class="flex items-center justify-between">
            <div>
              <h5 class="text-lg font-semibold text-gray-900">Reservar Cita</h5>
              <p class="text-sm text-gray-600 mt-1">con {{ barber?.user.name }}</p>
            </div>
            <button 
              type="button" 
              class="text-gray-400 hover:text-gray-600 transition-colors" 
              @click="closeBookingModal"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Contenido del Modal -->
        <div class="p-6">
          <AppointmentForm 
            :barber="barber" 
            :services="services" 
            @submit="bookAppointment" 
            @cancel="closeBookingModal" 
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
import BarberProfile from '../components/barbers/BarberProfile.vue'
import AppointmentForm from '../components/appointments/AppointmentForm.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'BarberProfileView',
  components: {
    BarberProfile,
    AppointmentForm
  },
  props: {
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      barber: null,
      services: [],
      loading: false,
      isBookingModalVisible: false
    }
  },
  computed: {
    ...mapGetters(['isAuthenticated'])
  },
  async mounted() {
    await this.loadBarber()
    await this.loadBarberStats()
    await this.loadServices()
  },
  methods: {
    async loadBarber() {
      this.loading = true
      try {
        const response = await BarberService.getById(this.id)
        this.barber = response.data
      } catch (error) {
        console.error('Error loading barber:', error)
        await AlertService.error('Error al cargar el perfil del barbero')
      } finally {
        this.loading = false
      }
    },

    async loadBarberStats() {
      try {
        await this.$nextTick()
        

        if (this.$refs.barberProfile && this.$refs.barberProfile.loadBarberStats) {
          await this.$refs.barberProfile.loadBarberStats()
        }
      } catch (error) {
        console.error('Error loading barber stats in view:', error)
      }
    },

    async loadServices() {
      try {
        const response = await ServiceService.getAll()
        this.services = response.data
      } catch (error) {
        console.error('Error loading services:', error)
      }
    },

    openBookingModal() {
      if (!this.isAuthenticated) {
        this.showToast('info', 'Por favor inicia sesión para reservar una cita')
        this.$router.push('/login')
        return
      }
      this.isBookingModalVisible = true
    },

    closeBookingModal() {
      this.isBookingModalVisible = false
    },

    async bookAppointment(appointmentData) {
      try {
        await AppointmentService.create(appointmentData)
        this.closeBookingModal()
        await AlertService.appointmentCreated()
        this.$router.push('/appointments')
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al reservar cita')
        await AlertService.error(errorMessage)
      }
    },

    getErrorMessage(error, defaultMessage = 'Ha ocurrido un error') {
      return error.response?.data?.message || error.message || defaultMessage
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

.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e0 #f7fafc;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f7fafc;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: #cbd5e0;
  border-radius: 3px;
}
</style>