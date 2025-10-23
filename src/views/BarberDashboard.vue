<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Dashboard de Barbero</h1>
            <p class="text-sm text-gray-600 mt-1">Gestiona tus citas y atiende a tus clientes</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="flex items-center px-3 py-2 bg-amber-50 rounded-lg border border-amber-200">
              <svg class="w-5 h-5 text-amber-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
              </svg>
              <span class="text-sm font-medium text-amber-700">Barbero Activo</span>
            </div>
            <button 
              @click="refreshAppointments"
              class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Actualizar
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Estadísticas -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <!-- Total Citas -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-600">Total Citas</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.total }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Pendientes -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg class="h-6 w-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-600">Pendientes</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.pending }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Confirmadas -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-600">Confirmadas</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.confirmed }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Completadas -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-600">Completadas</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.completed }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Ingreso Total -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <svg class="h-6 w-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-600">Ingreso Total</p>
                <p class="text-xl font-bold text-gray-900">Q{{ stats.totalEarnings }}</p>
                <p class="text-xs text-gray-500 mt-1">De citas completadas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filtros -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 class="text-lg font-semibold text-gray-900">Filtros y Búsqueda</h3>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
              <input 
                type="date" 
                v-model="filters.date" 
                @change="loadAppointments"
                class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
              <select 
                v-model="filters.status" 
                @change="loadAppointments"
                class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Todos los estados</option>
                <option value="pending">Pendientes</option>
                <option value="confirmed">Confirmadas</option>
                <option value="completed">Completadas</option>
                <option value="cancelled">Canceladas</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Cliente</label>
              <input 
                type="text" 
                v-model="filters.client" 
                placeholder="Buscar por cliente..."
                class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
            </div>
            
            <div class="flex items-end">
              <button 
                @click="clearFilters"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Lista de Citas -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900">Mis Citas</h3>
            <div class="text-sm text-gray-600">
              Mostrando <span class="font-medium">{{ filteredAppointments.length }}</span> de <span class="font-medium">{{ appointments.length }}</span> citas
            </div>
          </div>
        </div>

        <div class="p-6">
          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center items-center py-12">
            <div class="text-center">
              <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p class="text-gray-600">Cargando tus citas...</p>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else-if="filteredAppointments.length === 0" class="text-center py-12">
            <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <h3 class="text-lg font-medium text-gray-900 mb-2">
              {{ appointments.length === 0 ? 'No tienes citas asignadas' : 'No se encontraron citas con los filtros seleccionados' }}
            </h3>
            <p class="text-gray-600">
              {{ appointments.length === 0 ? 'Las citas aparecerán aquí cuando te sean asignadas.' : 'Intenta con otros criterios de búsqueda.' }}
            </p>
          </div>

          <!-- Lista Citas-->
          <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <AppointmentCard 
              v-for="appointment in filteredAppointments" 
              :key="appointment._id" 
              :appointment="appointment" 
              @confirm="confirmAppointment"
              @complete="completeAppointment"
              @cancel="cancelAppointment"
              @details="viewAppointmentDetails"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de detalles de la cita -->
    <div v-if="selectedAppointment" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Detalles de la Cita</h3>
          <button @click="selectedAppointment = null" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="space-y-6">
          <!-- Información del Cliente -->
          <div>
            <h4 class="text-sm font-medium text-gray-900 mb-3">Información del Cliente</h4>
            <div class="bg-gray-50 rounded-lg p-4">
              <div class="flex items-center space-x-3">
                <div class="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-medium text-blue-600">
                    {{ getInitials(selectedAppointment.client.name) }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ selectedAppointment.client.name }}</p>
                  <p class="text-sm text-gray-600">{{ selectedAppointment.client.email }}</p>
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
                <p class="text-sm font-medium text-gray-900">{{ selectedAppointment.service.name }}</p>
              </div>
              <div>
                <label class="text-xs font-medium text-gray-500">Duración</label>
                <p class="text-sm font-medium text-gray-900">{{ selectedAppointment.service.duration }} minutos</p>
              </div>
              <div>
                <label class="text-xs font-medium text-gray-500">Precio</label>
                <p class="text-sm font-medium text-gray-900">Q{{ selectedAppointment.service.price }}</p>
              </div>
              <div>
                <label class="text-xs font-medium text-gray-500">Fecha</label>
                <p class="text-sm font-medium text-gray-900">{{ formatDate(selectedAppointment.date) }}</p>
              </div>
              <div class="col-span-2">
                <label class="text-xs font-medium text-gray-500">Horario</label>
                <p class="text-sm font-medium text-gray-900">
                  {{ selectedAppointment.startTime }} - {{ calculateEndTime(selectedAppointment) }}
                </p>
              </div>
            </div>
          </div>

          <!-- Estado de la Cita -->
          <div>
            <h4 class="text-sm font-medium text-gray-900 mb-3">Estado de la Cita</h4>
            <div class="flex items-center">
              <span 
                :class="[
                  'px-3 py-1 rounded-full text-xs font-medium',
                  getStatusBadgeClass(selectedAppointment.status)
                ]"
              >
                {{ getStatusText(selectedAppointment.status) }}
              </span>
            </div>
          </div>

          <!-- Notas -->
          <div v-if="selectedAppointment.notes">
            <h4 class="text-sm font-medium text-gray-900 mb-3">Notas del Cliente</h4>
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="text-sm text-gray-700">{{ selectedAppointment.notes }}</p>
            </div>
          </div>

          <!-- Calificación -->
          <div v-if="selectedAppointment.status === 'completed' && selectedAppointment.rating">
            <h4 class="text-sm font-medium text-gray-900 mb-3">Calificación del Cliente</h4>
            <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div class="flex items-center mb-2">
                <div class="flex space-x-1">
                  <span 
                    v-for="star in 5" 
                    :key="star" 
                    class="text-lg"
                    :class="star <= selectedAppointment.rating ? 'text-yellow-400' : 'text-gray-300'"
                  >
                    ★
                  </span>
                </div>
                <span class="ml-2 text-sm font-medium text-gray-700">{{ selectedAppointment.rating }}/5</span>
              </div>
              <p v-if="selectedAppointment.review" class="text-sm text-gray-700 mt-2">{{ selectedAppointment.review }}</p>
            </div>
          </div>

          <!-- Acción -->
          <div class="flex items-center justify-between pt-4 border-t border-gray-200">
            <div class="flex space-x-3">
              <button
                v-if="selectedAppointment.status === 'pending'"
                @click="confirmAppointment(selectedAppointment._id)"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Confirmar
              </button>
              
              <button
                v-if="selectedAppointment.status === 'confirmed'"
                @click="completeAppointment(selectedAppointment._id)"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Completar
              </button>
              
              <button
                v-if="selectedAppointment.status !== 'completed' && selectedAppointment.status !== 'cancelled'"
                @click="cancelAppointment(selectedAppointment._id)"
                class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                Cancelar
              </button>
            </div>
            
            <button
              @click="selectedAppointment = null"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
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
import AppointmentCard from '../components/appointments/AppointmentCard.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'BarberDashboard',
  components: {
    AppointmentCard
  },
  data() {
    return {
      appointments: [],
      loading: false,
      selectedAppointment: null,
      filters: {
        date: '',
        status: '',
        client: ''
      },
      stats: {
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0, 
        totalEarnings: 0 
      }
    }
  },
  computed: {
    ...mapGetters(['user', 'isBarber']),
    filteredAppointments() {
      let filtered = this.appointments

      if (this.filters.date) {
        filtered = filtered.filter(app => app.date === this.filters.date)
      }

      if (this.filters.status) {
        filtered = filtered.filter(app => app.status === this.filters.status)
      }

      if (this.filters.client) {
        const query = this.filters.client.toLowerCase()
        filtered = filtered.filter(app => 
          app.client.name.toLowerCase().includes(query)
        )
      }

      return filtered
    }
  },
  watch: {
    filters: {
      deep: true,
      handler() {
        this.calculateStats()
      }
    }
  },
  async mounted() {
    if (!this.isBarber) {
      this.$router.push('/dashboard')
      return
    }
    await this.loadAppointments()
  },
  methods: {

    getStatusBadgeClass(status) {
      const statusClasses = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'confirmed': 'bg-green-100 text-green-800',
        'completed': 'bg-blue-100 text-blue-800',
        'cancelled': 'bg-red-100 text-red-800'
      }
      return statusClasses[status] || 'bg-gray-100 text-gray-800'
    },

    getStatusText(status) {
      const statusTexts = {
        'pending': 'Pendiente',
        'confirmed': 'Confirmada',
        'completed': 'Completada',
        'cancelled': 'Cancelada'
      }
      return statusTexts[status] || status
    },

    async loadAppointments() {
      this.loading = true
      try {
        const response = await AppointmentService.getMyBarberAppointments()
        this.appointments = response.data
        this.calculateStats()
      } catch (error) {
        console.error('Error loading barber appointments:', error)
        try {
          const allResponse = await AppointmentService.getAll()
          this.appointments = allResponse.data.filter(app => 
            app.barber._id === this.user._id
          )
          this.calculateStats()
        } catch (fallbackError) {
          console.error('Fallback error:', fallbackError)
          this.showToast('error', 'Error al cargar las citas')
        }
      } finally {
        this.loading = false
      }
    },

    calculateStats() {
      const filtered = this.filteredAppointments
      
      this.stats.total = filtered.length
      this.stats.pending = filtered.filter(app => app.status === 'pending').length
      this.stats.confirmed = filtered.filter(app => app.status === 'confirmed').length
      this.stats.completed = filtered.filter(app => app.status === 'completed').length
      
      this.stats.totalEarnings = filtered
        .filter(app => app.status === 'completed')
        .reduce((total, app) => total + (app.service.price || 0), 0)
    },

    async confirmAppointment(appointmentId) {
      try {
        await AppointmentService.update(appointmentId, { status: 'confirmed' })
        await AlertService.appointmentConfirmed() 
        await this.loadAppointments()
        this.selectedAppointment = null
      } catch (error) {
        await AlertService.error('Error al confirmar la cita')
      }
    },

    async completeAppointment(appointmentId) {
      const result = await AlertService.confirm(
        '¿Marcar como completada?',
        'La cita se marcará como completada y el cliente podrá calificarla.',
        'Completar',
        'Cancelar'
      )

      if (result.isConfirmed) {
        try {
          await AppointmentService.update(appointmentId, { status: 'completed' })
          await AlertService.appointmentCompleted()
          await this.loadAppointments()
          this.selectedAppointment = null
        } catch (error) {
          await AlertService.error('Error al completar la cita')
        }
      }
    },

    async cancelAppointment(appointmentId) {
      const result = await AlertService.confirmCancelAppointment()
      
      if (result.isConfirmed) {
        try {
          await AppointmentService.cancel(appointmentId)
          await AlertService.appointmentCancelled()
          await this.loadAppointments()
          this.selectedAppointment = null
        } catch (error) {
          await AlertService.error('Error al cancelar la cita')
        }
      }
    },

    viewAppointmentDetails(appointment) {
      this.selectedAppointment = appointment
    },

    refreshAppointments() {
      this.loadAppointments()
    },

    clearFilters() {
      this.filters = {
        date: '',
        status: '',
        client: ''
      }
    },

    getInitials(name) {
      if (!name) return 'C'
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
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