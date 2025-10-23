<template>
  <div class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
    <!-- Header con ID y Estado -->
    <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <span class="text-sm text-gray-500 font-medium">#{{ appointment._id.slice(-6).toUpperCase() }}</span>
      <span :class="getStatusBadgeClasses(appointment.status)" class="px-3 py-1 rounded-full text-xs font-semibold">
        {{ getStatusText(appointment.status) }}
      </span>
    </div>
    
    <div class="p-6">
      <!-- Fecha y hora principal -->
      <div class="flex justify-between items-start mb-4">
        <h3 class="text-lg font-bold text-gray-900">{{ formatDate(appointment.date) }}</h3>
      </div>
      
      <div class="flex items-center text-gray-600 mb-6">
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span class="font-medium">{{ appointment.startTime }} - {{ calculateEndTime() }}</span>
      </div>
      
      <!-- Detalles del servicio -->
      <div class="space-y-3 mb-6">
        <div class="flex items-start">
          <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900">Barbero</p>
            <p class="text-sm text-gray-500 truncate">{{ getBarberName() }}</p>
          </div>
        </div>
        
        <div class="flex items-start">
          <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
            <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 011.414.586l.775.776a2.5 2.5 0 001.414.586H15M6 20v-2a6 6 0 1112 0v2H6z"></path>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900">Servicio</p>
            <p class="text-sm text-gray-500 truncate">{{ appointment.service?.name || 'Servicio no disponible' }}</p>
          </div>
        </div>
        
        <div class="flex items-start">
          <div class="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
            <svg class="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900">Precio</p>
            <p class="text-sm font-semibold text-gray-900">Q{{ appointment.service?.price || '0' }}</p>
          </div>
        </div>
      </div>
      
      <!-- Notas -->
      <div v-if="appointment.notes" class="bg-gray-50 rounded-lg p-4 mb-4">
        <div class="flex items-start">
          <svg class="w-4 h-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1-8l-4-4H5a2 2 0 00-2 2v3"></path>
          </svg>
          <div>
            <p class="text-sm font-medium text-gray-900 mb-1">Notas</p>
            <p class="text-sm text-gray-600">{{ appointment.notes }}</p>
          </div>
        </div>
      </div>
      
      <!-- Calificación -->
      <div v-if="appointment.rating" class="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
        <div class="flex items-center mb-2">
          <div class="flex items-center">
            <svg v-for="star in 5" :key="star" 
                 :class="star <= appointment.rating ? 'text-amber-400' : 'text-gray-300'" 
                 class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
            <span class="ml-2 text-sm font-medium text-gray-700">{{ appointment.rating }}/5</span>
          </div>
        </div>
        <p v-if="appointment.review" class="text-sm text-gray-600 italic">"{{ appointment.review }}"</p>
      </div>
      
      <!-- Info del cliente (para barberos/admins) -->
      <div v-if="(isBarber || isAdmin) && appointment.client" class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <h4 class="text-sm font-medium text-blue-900 mb-2">Información del Cliente</h4>
        <div class="space-y-1">
          <p class="text-sm text-blue-700">
            <span class="font-medium">Nombre:</span> {{ appointment.client.name || 'Cliente no disponible' }}
          </p>
          <p v-if="appointment.client.phone" class="text-sm text-blue-700">
            <span class="font-medium">Teléfono:</span> {{ appointment.client.phone }}
          </p>
        </div>
      </div>
    </div>
    
    <!-- Footer con botones -->
    <div class="bg-gray-50 px-6 py-4 border-t border-gray-100">
      <div class="flex flex-wrap gap-2">
        <!-- Botones para Cliente -->
        <template v-if="isClient">
          <button v-if="canCancel" 
                  class="inline-flex items-center px-3 py-2 border border-amber-300 text-sm font-medium rounded-lg text-amber-700 bg-amber-50 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
                  @click="$emit('cancel', appointment._id)"
                  :title="`Cancelar cita (${cancelTimeRemaining})`">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            Cancelar
          </button>
          
          <button v-if="canRate" 
                  class="inline-flex items-center px-3 py-2 border border-blue-300 text-sm font-medium rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  @click="$emit('rate', appointment)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
            </svg>
            Calificar
          </button>
          
          <button v-if="canReschedule" 
                  class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  @click="$emit('reschedule', appointment)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            Reprogramar
          </button>
        </template>
        
        <!-- Botones para Barbero -->
        <template v-if="isBarber">
          <button v-if="canConfirm" 
                  class="inline-flex items-center px-3 py-2 border border-green-300 text-sm font-medium rounded-lg text-green-700 bg-green-50 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  @click="$emit('confirm', appointment._id)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Confirmar
          </button>
          
          <button v-if="canComplete" 
                  class="inline-flex items-center px-3 py-2 border border-blue-300 text-sm font-medium rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  @click="$emit('complete', appointment._id)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Completar
          </button>
          
          <button v-if="canBarberCancel" 
                  class="inline-flex items-center px-3 py-2 border border-red-300 text-sm font-medium rounded-lg text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                  @click="$emit('cancel', appointment._id)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            Cancelar
          </button>
        </template>
        
        <!-- Botones para Admin -->
        <template v-if="isAdmin">
          <button class="inline-flex items-center px-3 py-2 border border-blue-300 text-sm font-medium rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  @click="$emit('view', appointment)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
            Detalles
          </button>
          
          <button v-if="appointment.status !== 'cancelled' && appointment.status !== 'completed'" 
                  class="inline-flex items-center px-3 py-2 border border-amber-300 text-sm font-medium rounded-lg text-amber-700 bg-amber-50 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
                  @click="$emit('edit', appointment)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
            Editar
          </button>
          
          <button v-if="appointment.status !== 'cancelled'" 
                  class="inline-flex items-center px-3 py-2 border border-red-300 text-sm font-medium rounded-lg text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                  @click="$emit('adminCancel', appointment._id)">
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"></path>
            </svg>
            Cancelar
          </button>
        </template>
        
        <!-- Botón universal para ver detalles -->
        <button 
        v-tooltip="'Ver detalle'"
        class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ml-auto"
                @click="$emit('details', appointment)">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'AppointmentCard',
  props: {
    appointment: {
      type: Object,
      required: true
    },
    compact: {
      type: Boolean,
      default: false
    }
  },
  emits: [
    'cancel', 'rate', 'reschedule', 'confirm', 'complete', 
    'view', 'edit', 'adminCancel', 'details'
  ],
  computed: {
    ...mapGetters(['user', 'isAdmin', 'isBarber', 'isClient']),
    
    // Permisos para Clientes
    canCancel() {
      if (!this.isClient) return false
      
      const now = new Date()
      const appointmentDateTime = this.getAppointmentDateTime()
      
      return (this.appointment.status === 'pending' || this.appointment.status === 'confirmed') &&
             (appointmentDateTime - now) > 2 * 60 * 60 * 1000
    },
    
    canRate() {
      return this.isClient && 
             this.appointment.status === 'completed' && 
             !this.appointment.rating
    },
    
    canReschedule() {
      if (!this.isClient) return false
      
      const now = new Date()
      const appointmentDateTime = this.getAppointmentDateTime()
      
      return (this.appointment.status === 'pending' || this.appointment.status === 'confirmed') &&
             (appointmentDateTime - now) > 4 * 60 * 60 * 1000
    },
    
    // Permisos para Barberos
    canConfirm() {
      return this.isBarber && this.appointment.status === 'pending'
    },
    
    canComplete() {
      return this.isBarber && this.appointment.status === 'confirmed'
    },
    
    canBarberCancel() {
      return this.isBarber && 
             this.appointment.status !== 'cancelled' && 
             this.appointment.status !== 'completed'
    },
    
    // Tiempo restante para cancelación
    cancelTimeRemaining() {
      if (!this.canCancel) return ''
      
      const now = new Date()
      const appointmentDateTime = this.getAppointmentDateTime()
      const diffMs = appointmentDateTime - now
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
      const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
      
      if (diffHours > 0) {
        return `${diffHours}h ${diffMinutes}m`
      }
      return `${diffMinutes}m`
    }
  },
  methods: {

    getBarberName() {

      if (this.isBarber && this.user) {
        return this.user.name
      }
      
      if (this.appointment.barber) {

        if (this.appointment.barber.user && this.appointment.barber.user.name) {
          return this.appointment.barber.user.name
        }

        if (this.appointment.barber.name) {
          return this.appointment.barber.name
        }
      }
      
      return 'Barbero no disponible'
    },
    
    getAppointmentDateTime() {
      const appointmentDate = new Date(this.appointment.date)
      const appointmentTime = this.appointment.startTime.split(':')
      appointmentDate.setHours(parseInt(appointmentTime[0]), parseInt(appointmentTime[1]), 0, 0)
      return appointmentDate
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
    
    getStatusText(status) {
      const statusMap = {
        'pending': 'Pendiente',
        'confirmed': 'Confirmada',
        'completed': 'Completada',
        'cancelled': 'Cancelada'
      }
      return statusMap[status] || status
    },
    
    getStatusBadgeClasses(status) {
      const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold'
      const statusClasses = {
        'pending': 'bg-amber-100 text-amber-800',
        'confirmed': 'bg-green-100 text-green-800',
        'completed': 'bg-blue-100 text-blue-800',
        'cancelled': 'bg-red-100 text-red-800'
      }
      return `${baseClasses} ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`
    },
    
    calculateEndTime() {
      if (!this.appointment.service || !this.appointment.startTime) {
        return 'N/A'
      }
      
      const startTime = this.appointment.startTime
      const duration = this.appointment.service.duration || 30
      
      const [hours, minutes] = startTime.split(':').map(Number)
      const startDate = new Date(0, 0, 0, hours, minutes)
      const endDate = new Date(startDate.getTime() + duration * 60000)
      
      return endDate.toTimeString().substring(0, 5)
    }
  }
}
</script>

<style scoped>

</style>