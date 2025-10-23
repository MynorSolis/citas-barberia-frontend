<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Mis Citas</h1>
            <p class="text-sm text-gray-600 mt-1">Gestiona y programa tus citas de barbería</p>
          </div>
          <button 
            @click="showCreateModal = true"
            class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Nueva Cita
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Tabs Navigation -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <nav class="flex space-x-8 px-6" aria-label="Tabs">
          <button
            @click="activeTab = 'upcoming'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === 'upcoming'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            <svg :class="['w-5 h-5 mr-2 inline', activeTab === 'upcoming' ? 'text-blue-600' : 'text-gray-400']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            Próximas Citas
          </button>
          
          <button
            @click="activeTab = 'past'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === 'past'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            <svg :class="['w-5 h-5 mr-2 inline', activeTab === 'past' ? 'text-blue-600' : 'text-gray-400']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
            </svg>
            Historial
          </button>
        </nav>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p class="text-gray-600">Cargando tus citas...</p>
        </div>
      </div>

      <!-- Contenido -->
      <div v-else>
        <!-- Próximas citas -->
        <div v-if="activeTab === 'upcoming'">
          <div v-if="upcomingAppointments.length === 0" class="text-center py-12">
            <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No tienes citas programadas</h3>
            <p class="text-gray-600 mb-6">Reserva tu primera cita y luce tu mejor estilo</p>
            <button 
              @click="showCreateModal = true"
              class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Reservar Mi Primera Cita
            </button>
          </div>

          <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AppointmentCard 
            v-for="appointment in upcomingAppointments" 
            :key="appointment._id" 
            :appointment="appointment" 
            @cancel="cancelAppointment"
            @rate="openRatingModal"
            @reschedule="openRescheduleModal"
            @details="viewAppointmentDetails"
          />
          </div>
        </div>

        <!-- Citas pasadas -->
        <div v-if="activeTab === 'past'">
          <div v-if="pastAppointments.length === 0" class="text-center py-12">
            <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
            </svg>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No hay citas en tu historial</h3>
            <p class="text-gray-600">Tus citas completadas y canceladas aparecerán aquí.</p>
          </div>

          <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AppointmentCard 
            v-for="appointment in pastAppointments" 
            :key="appointment._id" 
            :appointment="appointment" 
            @rate="openRatingModal"
            @details="viewAppointmentDetails"
          />
          </div>
        </div>
      </div>
    </div>

    <!-- Clasificación Modal -->
    <div v-if="isRatingModalVisible" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Calificar Servicio</h3>
          <button @click="isRatingModalVisible = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form @submit.prevent="submitRating" class="space-y-4">
          <div class="text-center">
            <p class="text-gray-600 mb-4">¿Cómo calificarías el servicio de {{ currentAppointment.barber.user.name }}?</p>
            <div class="flex justify-center space-x-1 mb-4">
              <span 
                v-for="star in 5" 
                :key="star" 
                @click="ratingData.rating = star"
                class="text-3xl cursor-pointer transition-colors"
                :class="star <= ratingData.rating ? 'text-yellow-400' : 'text-gray-300'"
              >
                ★
              </span>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Comentario (opcional)</label>
            <textarea 
              v-model="ratingData.review" 
              rows="3" 
              class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Comparte tu experiencia..."
            ></textarea>
          </div>
          
          <div class="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="isRatingModalVisible = false"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="isSubmittingRating"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <div v-if="isSubmittingRating" class="animate-spin rounded-full h-4 w-4 border-b border-white mr-2"></div>
              {{ isSubmittingRating ? 'Enviando...' : 'Enviar Calificación' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal para crear citas -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Nueva Cita</h3>
          <button @click="showCreateModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <AppointmentForm 
            :barbers="barbers" 
            :services="services" 
            @submit="createAppointment" 
            @cancel="showCreateModal = false" 
          />
        </div>
      </div>
    </div>

    <!--Modal de reprogramación -->
    <div v-if="isRescheduleModalVisible && currentAppointment" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="text-lg font-semibold text-gray-900">Reprogramar Cita</h3>
            <p class="text-sm text-gray-600 mt-1">Servicio: <span class="font-medium text-blue-600">{{ currentAppointment.service.name }}</span></p>
          </div>
          <button @click="isRescheduleModalVisible = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <AppointmentForm 
            :barbers="barbers" 
            :services="services"
            :barber="currentAppointment.barber"
            :preselectedService="currentAppointment.service._id"
            @submit="rescheduleAppointment" 
            @cancel="isRescheduleModalVisible = false" 
          />
        </div>
      </div>
    </div>

    <!-- Modal de detalles de la cita -->
<div v-if="selectedAppointmentDetails" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
  <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Detalles de la Cita</h3>
      <button @click="selectedAppointmentDetails = null" class="text-gray-400 hover:text-gray-600">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <div class="space-y-6">
      <!-- Información del Barbero -->
      <div>
        <h4 class="text-sm font-medium text-gray-900 mb-3">Información del Barbero</h4>
        <div class="bg-gray-50 rounded-lg p-4">
          <div class="flex items-center space-x-3">
            <div class="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
              <span class="text-sm font-medium text-amber-600">
                {{ getInitials(selectedAppointmentDetails.barber.user.name) }}
              </span>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-900">{{ selectedAppointmentDetails.barber.user.name }}</p>
              <p class="text-sm text-gray-600">{{ selectedAppointmentDetails.barber.specialty }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Detalles del Servicio -->
      <div>
        <h4 class="text-sm font-medium text-gray-900 mb-3">Detalles del Servicio</h4>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-medium text-gray-500">Servicio</label>
            <p class="text-sm font-medium text-gray-900">{{ selectedAppointmentDetails.service.name }}</p>
          </div>
          <div>
            <label class="text-xs font-medium text-gray-500">Duración</label>
            <p class="text-sm font-medium text-gray-900">{{ selectedAppointmentDetails.service.duration }} minutos</p>
          </div>
          <div>
            <label class="text-xs font-medium text-gray-500">Precio</label>
            <p class="text-sm font-medium text-gray-900">Q{{ selectedAppointmentDetails.service.price }}</p>
          </div>
          <div>
            <label class="text-xs font-medium text-gray-500">Fecha</label>
            <p class="text-sm font-medium text-gray-900">{{ formatDate(selectedAppointmentDetails.date) }}</p>
          </div>
          <div class="col-span-2">
            <label class="text-xs font-medium text-gray-500">Horario</label>
            <p class="text-sm font-medium text-gray-900">
              {{ selectedAppointmentDetails.startTime }} - {{ calculateEndTime(selectedAppointmentDetails) }}
            </p>
          </div>
        </div>
      </div>

      <!-- Notas -->
      <div v-if="selectedAppointmentDetails.notes">
        <h4 class="text-sm font-medium text-gray-900 mb-3">Notas</h4>
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p class="text-sm text-gray-700">{{ selectedAppointmentDetails.notes }}</p>
        </div>
      </div>

      <!-- Botón cerrar -->
      <div class="flex items-center justify-end pt-4 border-t border-gray-200">
        <button
          @click="selectedAppointmentDetails = null"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cerrar
        </button>
      </div>
    </div>
  </div>
</div>
  
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import AppointmentService from '../services/appointments'
import BarberService from '../services/barbers'
import ServiceService from '../services/services'
import AppointmentCard from '../components/appointments/AppointmentCard.vue'
import AppointmentForm from '../components/appointments/AppointmentForm.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'Appointments',
  components: {
    AppointmentCard,
    AppointmentForm
  },
  data() {
    return {
      appointments: [],
      loading: false,
      activeTab: 'upcoming',
      isRatingModalVisible: false,
      isRescheduleModalVisible: false,
      showCreateModal: false,
      isSubmittingRating: false,
      selectedAppointmentDetails: null,
      ratingData: {
        rating: 5,
        review: ''
      },
      currentAppointment: null,
      barbers: [],
      services: []
    }
  },
  computed: {
    ...mapGetters(['user']),
    upcomingAppointments() {
      return this.appointments.filter(a => 
        a.status !== 'cancelled' && a.status !== 'completed' &&
        new Date(a.date) >= new Date().setHours(0, 0, 0, 0)
      ).sort((a, b) => new Date(a.date) - new Date(b.date))
    },
    pastAppointments() {
      return this.appointments.filter(a => 
        a.status === 'completed' || a.status === 'cancelled' ||
        new Date(a.date) < new Date().setHours(0, 0, 0, 0)
      ).sort((a, b) => new Date(b.date) - new Date(a.date))
    }
  },
  async mounted() {
    await this.loadAppointments()
    await this.loadBarbersAndServices()
  },
  methods: {
    async loadAppointments() {
      this.loading = true
      try {
        const response = await AppointmentService.getUserAppointments()
        this.appointments = response.data
      } catch (error) {
        console.error('Error loading appointments:', error)
        this.showToast('error', 'Error al cargar las citas')
      } finally {
        this.loading = false
      }
    },

    async loadBarbersAndServices() {
      try {
        const [barbersRes, servicesRes] = await Promise.all([
          BarberService.getAll(),
          ServiceService.getAll()
        ])
        this.barbers = barbersRes.data
        this.services = servicesRes.data
      } catch (error) {
        console.error('Error loading barbers and services:', error)
        this.showToast('error', 'Error al cargar barberos y servicios')
      }
    },

    async cancelAppointment(id) {
      const result = await AlertService.confirmCancelAppointment()
      
      if (result.isConfirmed) {
        try {
          await AppointmentService.cancel(id)
          await AlertService.appointmentCancelled()
          await this.loadAppointments()
        } catch (error) {
          const errorMessage = this.getErrorMessage(error, 'Error al cancelar cita')
          await AlertService.error(errorMessage)
        }
      }
    },

    openRatingModal(appointment) {
      this.currentAppointment = appointment
      this.ratingData = { rating: 5, review: '' }
      this.isRatingModalVisible = true
    },

    openRescheduleModal(appointment) {
      this.currentAppointment = appointment
      this.isRescheduleModalVisible = true
    },

    async submitRating() {
      this.isSubmittingRating = true
      try {
        await AppointmentService.rate(this.currentAppointment._id, this.ratingData)
        this.isRatingModalVisible = false
        await AlertService.success('¡Gracias por tu calificación!', 'Tu opinión nos ayuda a mejorar')
        await this.loadAppointments()
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al enviar calificación')
        await AlertService.error(errorMessage)
      } finally {
        this.isSubmittingRating = false
      }
    },

    async createAppointment(appointmentData) {
      try {
        await AppointmentService.create(appointmentData)
        this.showCreateModal = false
        await AlertService.appointmentCreated()
        await this.loadAppointments()
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al reservar cita')
        await AlertService.error(errorMessage)
      }
    },

    async rescheduleAppointment(appointmentData) {
      try {
        await AppointmentService.cancel(this.currentAppointment._id)
        await AppointmentService.create(appointmentData)
        
        this.isRescheduleModalVisible = false
        await AlertService.success('Cita Reprogramada', 'Tu cita ha sido reprogramada exitosamente')
        await this.loadAppointments()
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al reprogramar cita')
        await AlertService.error(errorMessage)
      }
    },

viewAppointmentDetails(appointment) {
    this.selectedAppointmentDetails = appointment
  },
  
  getInitials(name) {
    if (!name) return 'B'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
  },

    formatDate(date) {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }
    return new Date(date).toLocaleDateString('es-ES', options)
  },
  
  calculateEndTime(appointment) {
    const startTime = appointment.startTime
    const duration = appointment.service.duration
    
    const [hours, minutes] = startTime.split(':').map(Number)
    const startDate = new Date(0, 0, 0, hours, minutes)
    const endDate = new Date(startDate.getTime() + duration * 60000)
    
    return endDate.toTimeString().substring(0, 5)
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