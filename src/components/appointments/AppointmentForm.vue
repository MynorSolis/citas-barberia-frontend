<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-if="!barber">
        <label class="block text-sm font-medium text-gray-700 mb-2">Barbero</label>
        <select 
          v-model="formData.barber" 
          required 
          @change="onBarberChange"
          class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Selecciona un barbero</option>
          <option v-for="b in barbers" :key="b._id" :value="b._id">
            {{ b.user.name }} - {{ b.specialty }}
          </option>
        </select>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Servicio</label>
        

        <div v-if="showPreselectedService" class="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-blue-900">{{ getPreselectedServiceName() }}</p>
              <p class="text-xs text-blue-700">
                Q{{ getPreselectedServicePrice() }} • {{ getPreselectedServiceDuration() }} min
              </p>
            </div>
            <button
              type="button"
              @click="clearPreselectedService"
              class="text-blue-600 hover:text-blue-800 text-xs font-medium"
            >
              Cambiar
            </button>
          </div>
        </div>
        

        <select 
          v-if="!showPreselectedService"
          v-model="formData.service" 
          required 
          @change="onServiceChange"
          class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Selecciona un servicio</option>
          <option v-for="s in services" :key="s._id" :value="s._id">
             {{ s.name }} - Q{{ s.price }} ({{ s.duration }} min)
          </option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
        <input 
          type="date" 
          v-model="formData.date" 
          required 
          :min="minDate"
          @change="onDateChange"
          class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Hora
          <span v-if="loadingTimes" class="text-xs text-gray-500">(Cargando...)</span>
        </label>
        <select 
          v-model="formData.startTime" 
          required 
          :disabled="!availableTimes.length || loadingTimes"
          class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
        >
          <option value="">
            {{ availableTimes.length === 0 && !loadingTimes 
               ? 'No hay horarios disponibles' 
               : 'Selecciona una hora' 
            }}
          </option>
          <option v-for="time in availableTimes" :key="time" :value="time">
            {{ time }}
          </option>
        </select>
        
        <!-- Mensaje informativo -->
        <div v-if="!formData.barber || !formData.date" class="mt-1 text-sm text-gray-500">
          Selecciona barbero y fecha para ver horarios
        </div>
        <div v-else-if="availableTimes.length === 0 && !loadingTimes" class="mt-1 text-sm text-red-600">
           No hay horarios disponibles para esta fecha
        </div>
        <div v-else-if="availableTimes.length > 0" class="mt-1 text-sm text-green-600">
           {{ availableTimes.length }} horarios disponibles
        </div>
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Notas adicionales (opcional)</label>
      <textarea 
        v-model="formData.notes" 
        rows="3" 
        placeholder="Especificaciones especiales para tu servicio..."
        class="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      ></textarea>
    </div>

    <div class="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
      <button
        type="button"
        @click="$emit('cancel')"
        class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Cancelar
      </button>
      <button
        type="submit"
        :disabled="!formData.startTime || submitting || loadingTimes"
        class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div v-if="submitting" class="animate-spin rounded-full h-4 w-4 border-b border-white mr-2"></div>
        {{ submitting ? 'Reservando...' : 'Reservar Cita' }}
      </button>
    </div>
  </form>
</template>

<script>
import BarberService from '../../services/barbers'

export default {
  name: 'AppointmentForm',
  props: {
    barber: {
      type: Object,
      default: null
    },
    barbers: {
      type: Array,
      default: () => []
    },
    services: {
      type: Array,
      required: true
    },
    preselectedService: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      formData: {
        barber: this.barber ? this.barber._id : '',
        service: this.preselectedService || '',
        date: '',
        startTime: '',
        notes: ''
      },
      availableTimes: [],
      loadingTimes: false,
      submitting: false,
      serviceCleared: false 
    }
  },
  computed: {
    minDate() {
      return new Date().toISOString().split('T')[0]
    },
    preselectedServiceId() {
      return this.preselectedService || ''
    },

    showPreselectedService() {
      return this.preselectedServiceId && !this.serviceCleared && this.formData.service === this.preselectedServiceId
    }
  },
  watch: {
    barber: {
      immediate: true,
      handler(newBarber) {
        if (newBarber) {
          this.formData.barber = newBarber._id

          if (this.formData.date) {
            this.loadAvailableTimes(newBarber._id, this.formData.date)
          }
        }
      }
    },
    preselectedService: {
      immediate: true,
      handler(newServiceId) {
        if (newServiceId) {
          this.formData.service = newServiceId
          this.serviceCleared = false
        }
      }
    }
  },
  methods: {
    async onBarberChange() {
      this.formData.startTime = '' 
      if (this.formData.date && this.formData.barber) {
        await this.loadAvailableTimes(this.formData.barber, this.formData.date)
      } else {
        this.availableTimes = []
      }
    },
    
    async onDateChange() {
      this.formData.startTime = '' 
      if (this.formData.barber && this.formData.date) {
        await this.loadAvailableTimes(this.formData.barber, this.formData.date)
      } else {
        this.availableTimes = []
      }
    },
    
    onServiceChange() {

      if (this.formData.barber && this.formData.date) {
        this.loadAvailableTimes(this.formData.barber, this.formData.date)
      }
    },
    
    async loadAvailableTimes(barberId, date) {
      this.loadingTimes = true
      this.availableTimes = []
      
      try {
        const response = await BarberService.getAvailableSlots(barberId, date)
        this.availableTimes = response.data
        
        if (this.availableTimes.length === 0) {
          this.showToast('warning', 'No hay horarios disponibles para esta fecha')
        }
      } catch (error) {
        console.error('Error loading available times:', error)
        this.showToast('error', 'Error al cargar horarios disponibles')
        this.availableTimes = []
      } finally {
        this.loadingTimes = false
      }
    },
    
    getPreselectedServiceName() {
      if (!this.preselectedServiceId) return ''
      const service = this.services.find(s => s._id === this.preselectedServiceId)
      return service ? service.name : 'Servicio seleccionado'
    },
    
    getPreselectedServicePrice() {
      if (!this.preselectedServiceId) return ''
      const service = this.services.find(s => s._id === this.preselectedServiceId)
      return service ? service.price : ''
    },
    
    getPreselectedServiceDuration() {
      if (!this.preselectedServiceId) return ''
      const service = this.services.find(s => s._id === this.preselectedServiceId)
      return service ? service.duration : ''
    },
    
    clearPreselectedService() {

      this.serviceCleared = true
      this.formData.service = ''
      this.$emit('clear-preselected')
    },
    
    async handleSubmit() {
      this.submitting = true
      try {

        if (!this.formData.barber || !this.formData.service || !this.formData.date || !this.formData.startTime) {
          this.showToast('error', 'Por favor completa todos los campos requeridos')
          return
        }
        
        await this.$emit('submit', this.formData)
      } catch (error) {
        console.error('Error in form submission:', error)
      } finally {
        this.submitting = false
      }
    },
    
    showToast(type, message) {
      if (this.$toast && typeof this.$toast[type] === 'function') {
        this.$toast[type](message)
      } else {
        console.log(`${type.toUpperCase()}: ${message}`)
      }
    }
  },
  emits: ['submit', 'cancel', 'clear-preselected']
}
</script>