<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Nuestros Servicios</h1>
            <p class="text-sm text-gray-600 mt-1">Descubre todos nuestros servicios de barbería premium</p>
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
                placeholder="Buscar servicio..."
              >
            </div>
            <div v-if="user?.role === 'admin'" class="flex items-center space-x-3">
              <button
                @click="showCreateModal = true"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Nuevo Servicio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p class="text-gray-600">Cargando servicios...</p>
        </div>
      </div>

      <!-- Contenido -->
      <div v-else>
        <!-- Empty State -->
        <div v-if="filteredServices.length === 0" class="text-center py-12">
          <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
          </svg>
          <h3 class="text-lg font-medium text-gray-900 mb-2">
            {{ services.length === 0 ? 'No hay servicios disponibles' : 'No se encontraron servicios' }}
          </h3>
          <p class="text-gray-600 mb-6">
            {{ services.length === 0 ? 'Los servicios aparecerán aquí cuando se agreguen.' : 'Intenta con otros términos de búsqueda.' }}
          </p>
        </div>

        <!-- Servicios Grid -->
        <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div 
            v-for="service in filteredServices" 
            :key="service._id" 
            class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden"
            :class="{'opacity-60': !service.available}"
          >
            <div class="p-6">
              <!-- Header -->
              <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                  <div class="flex items-center space-x-2 mb-2">
                    <h3 class="text-lg font-semibold text-gray-900">{{ service.name }}</h3>
                    <span v-if="service.popular" class="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                      Popular
                    </span>
                  </div>
                  <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {{ service.duration }} min
                    </span>
                    <span v-if="!service.available" class="text-red-500 font-medium">No disponible</span>
                  </div>
                </div>
                <div v-if="user?.role === 'admin'" class="flex items-center space-x-1">
                  <button
                    @click="editService(service)"
                    class="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                    v-tooltip="'Editar servicio'"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    @click="deleteService(service._id)"
                    class="p-1 text-gray-400 hover:text-red-600 transition-colors"
                    v-tooltip="'Eliminar servicio'"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Descripcion -->
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">{{ service.description }}</p>

              <!-- Precio y Acciones -->
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-2xl font-bold text-blue-600">Q{{ service.price }}</span>
                </div>
                
                <button
                  @click="selectServiceForBooking(service)"
                  :disabled="!service.available"
                  class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white transition-colors"
                  :class="service.available ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'"
                >
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  {{ service.available ? 'Reservar' : 'No disponible' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL DE RESERVA CON SERVICIO PRESELECCIONADO -->
    <div v-if="showBookingModal && selectedService" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="text-lg font-semibold text-gray-900">Reservar Cita</h3>
            <p class="text-sm text-gray-600 mt-1">Servicio seleccionado: <span class="font-medium text-blue-600">{{ selectedService.name }}</span></p>
          </div>
          <button @click="closeBookingModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <AppointmentForm 
            :barbers="barbers" 
            :services="services"
            :preselectedService="selectedService._id"
            @submit="createAppointment" 
            @cancel="closeBookingModal" 
          />
        </div>
      </div>
    </div>

    <!-- Crear/Editar modal de servicio (Admin) -->
    <div v-if="showCreateModal || editingService" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            {{ editingService ? 'Editar Servicio' : 'Nuevo Servicio' }}
          </h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form @submit.prevent="saveService" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Servicio</label>
            <input
              v-model="serviceData.name"
              type="text"
              required
              class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ej: Corte de cabello clásico"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <textarea
              v-model="serviceData.description"
              rows="3"
              class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe el servicio..."
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Duración (min)</label>
              <input
                v-model="serviceData.duration"
                type="number"
                required
                min="1"
                class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Precio</label>
              <input
                v-model="serviceData.price"
                type="number"
                required
                min="0"
                step="0.01"
                class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
            </div>
          </div>

          <div class="space-y-3">
            <div class="flex items-center">
              <input
                id="availableCheck"
                v-model="serviceData.available"
                type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
              <label for="availableCheck" class="ml-2 block text-sm text-gray-900">
                Servicio disponible
              </label>
            </div>
            
            <div class="flex items-center">
              <input
                id="popularCheck"
                v-model="serviceData.popular"
                type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
              <label for="popularCheck" class="ml-2 block text-sm text-gray-900">
                Marcar como popular
              </label>
            </div>
          </div>

          <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="isSaving"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
            >
              <div v-if="isSaving" class="animate-spin rounded-full h-4 w-4 border-b border-white mr-2"></div>
              {{ isSaving ? 'Guardando...' : (editingService ? 'Actualizar' : 'Crear') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ServiceService from '../services/services'
import BarberService from '../services/barbers'
import AppointmentService from '../services/appointments'
import AppointmentForm from '../components/appointments/AppointmentForm.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'ServicesView',
  components: {
    AppointmentForm
  },
  data() {
    return {
      services: [],
      barbers: [],
      loading: false,
      isSaving: false,
      searchQuery: '',
      showCreateModal: false,
      showBookingModal: false,
      editingService: null,
      selectedService: null,
      serviceData: {
        name: '',
        description: '',
        duration: 30,
        price: 0,
        available: true,
        popular: false
      }
    }
  },
  computed: {
    ...mapGetters(['user', 'isAuthenticated']),
    filteredServices() {
      if (!this.searchQuery) return this.services
      
      const query = this.searchQuery.toLowerCase()
      return this.services.filter(service => 
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
      )
    }
  },
  async mounted() {
    await this.loadServices()
    await this.loadBarbers()
  },
  methods: {
    async loadServices() {
      this.loading = true
      try {
        const response = await ServiceService.getAll()
        this.services = response.data
      } catch (error) {
        console.error('Error loading services:', error)
        this.showToast('error', 'Error al cargar los servicios')
      } finally {
        this.loading = false
      }
    },
    
    async loadBarbers() {
      try {
        const response = await BarberService.getAll()
        this.barbers = response.data
      } catch (error) {
        console.error('Error loading barbers:', error)
      }
    },
    
    selectServiceForBooking(service) {
      if (!this.isAuthenticated) {
        this.showToast('info', 'Por favor inicia sesión para reservar una cita')
        this.$router.push('/login')
        return
      }
      
      if (!service.available) {
        this.showToast('warning', 'Este servicio no está disponible actualmente')
        return
      }
      
      this.selectedService = service
      this.showBookingModal = true
    },
    
    closeBookingModal() {
      this.showBookingModal = false
      this.selectedService = null
    },
    
    async createAppointment(appointmentData) {
      try {
        await AppointmentService.create(appointmentData)
        await AlertService.appointmentCreated()
        this.closeBookingModal()
        this.$router.push('/appointments')
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al reservar cita')
        await AlertService.error(errorMessage)
      }
    },
    
    editService(service) {
      this.editingService = service
      this.serviceData = { ...service }
    },
    
    async deleteService(id) {
      const service = this.services.find(s => s._id === id)
      if (!service) return
      
      const result = await AlertService.confirm(
        '¿Eliminar Servicio?',
        `¿Estás seguro de eliminar "${service.name}"? Esta acción no se puede deshacer.`,
        'Sí, eliminar',
        'Cancelar'
      )
      
      if (result.isConfirmed) {
        try {
          await ServiceService.delete(id)
          await AlertService.success('Servicio Eliminado', 'El servicio ha sido eliminado exitosamente')
          await this.loadServices()
        } catch (error) {
          await AlertService.error('Error al eliminar el servicio')
        }
      }
    },
    
    closeModal() {
      this.showCreateModal = false
      this.editingService = null
      this.serviceData = {
        name: '',
        description: '',
        duration: 30,
        price: 0,
        available: true,
        popular: false
      }
    },
    
    async saveService() {
      this.isSaving = true
      try {
        if (this.editingService) {
          await ServiceService.update(this.editingService._id, this.serviceData)
          await AlertService.success('Servicio Actualizado', 'Los cambios se guardaron correctamente')
        } else {
          await ServiceService.create(this.serviceData)
          await AlertService.success('Servicio Creado', 'El nuevo servicio está disponible')
        }
        this.closeModal()
        await this.loadServices()
      } catch (error) {
        await AlertService.error('Error al guardar el servicio')
      } finally {
        this.isSaving = false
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
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>