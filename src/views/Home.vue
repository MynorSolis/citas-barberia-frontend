<template>
  <div class="min-h-screen bg-gray-50">

    <section class="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row items-center justify-between">
          <div class="lg:w-1/2 mb-8 lg:mb-0">
            <h1 class="text-4xl lg:text-5xl font-bold mb-4">Barbería de Estilo Profesional</h1>
            <p class="text-xl text-gray-300 mb-8 leading-relaxed">
              Reserva tu cita fácilmente y luce tu mejor estilo con nuestros barberos profesionales. 
              Experiencia premium a tu alcance.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link 
                v-if="!isAuthenticated" 
                to="/register" 
                class="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                </svg>
                Crear Cuenta
              </router-link>
              <router-link 
                to="/barbers" 
                class="inline-flex items-center justify-center px-6 py-3 border border-white text-white hover:bg-white hover:text-gray-900 font-medium rounded-lg transition-colors"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                Ver Barberos
              </router-link>
            </div>
          </div>
          <div class="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070" 
              alt="Barbería profesional" 
              class="rounded-xl shadow-2xl w-full h-64 lg:h-96 object-cover"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Servicios -->
    <section class="py-16 bg-white" v-if="servicesLoaded">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios de barbería premium para satisfacer todas tus necesidades de estilo
          </p>
        </div>
        
        <div v-if="featuredServices.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="service in featuredServices" 
            :key="service._id" 
            class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div class="p-6">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-semibold text-gray-900">{{ service.name }}</h3>
                <span v-if="service.popular" class="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                  Popular
                </span>
              </div>
              <p class="text-gray-600 mb-4 leading-relaxed">{{ service.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-blue-600">Q{{ service.price }}</span>
                <span class="text-gray-500">{{ service.duration }} min</span>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12">
          <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
          </svg>
          <p class="text-gray-500 text-lg">No hay servicios disponibles en este momento.</p>
        </div>
        
        <div class="text-center mt-12">
          <router-link 
            to="/services" 
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
          >
            Ver Todos los Servicios
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Barberos Destacados -->
    <section class="py-16 bg-gray-50" v-if="barbersLoaded">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Nuestros Barberos Destacados</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce a nuestro equipo de barberos profesionales dedicados a brindarte la mejor experiencia
          </p>
        </div>
        
        <div v-if="featuredBarbers.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="barber in featuredBarbers" 
            :key="barber._id" 
            class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div class="p-6 text-center">
              <div class="mb-4">
                <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <span class="text-white text-2xl font-bold">{{ getBarberInitials(barber.user.name) }}</span>
                </div>
              </div>
              
              <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ barber.user.name }}</h3>
              <p class="text-blue-600 font-medium mb-3">{{ barber.specialty }}</p>
              
              <div class="mb-4">
                <div v-if="barber.rating" class="flex items-center justify-center space-x-1">
                  <div class="flex">
                    <svg v-for="star in 5" :key="star" 
                         :class="star <= Math.round(barber.rating) ? 'text-amber-400' : 'text-gray-300'" 
                         class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  </div>
                  <span class="text-sm text-gray-600">({{ barber.ratingsCount }})</span>
                </div>
                <div v-else class="text-gray-400 text-sm">Sin calificaciones aún</div>
              </div>
              
              <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ barber.description }}</p>
              
              <router-link 
                :to="`/barber/${barber._id}`" 
                class="inline-flex items-center justify-center w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Ver Perfil
              </router-link>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12">
          <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <p class="text-gray-500 text-lg">No hay barberos disponibles en este momento.</p>
        </div>
        
        <div class="text-center mt-12">
          <router-link 
            to="/barbers" 
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
          >
            Ver Todos los Barberos
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </router-link>
        </div>
      </div>
    </section>


    <section class="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">¿Listo para tu próximo corte?</h2>
        <p class="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
          Descubre nuestros servicios premium y reserva tu cita con profesionales certificados
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link 
            to="/services" 
            class="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 hover:bg-blue-50 font-semibold rounded-lg transition-colors shadow-lg"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
            </svg>
            Ver Servicios
          </router-link>
          

        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ServiceService from '../services/services'
import BarberService from '../services/barbers'

export default {
  name: 'HomePage',
  data() {
    return {
      featuredServices: [],
      featuredBarbers: [],
      servicesLoaded: false,
      barbersLoaded: false
    }
  },
  computed: {
    ...mapGetters(['isAuthenticated'])
  },
  async mounted() {
    await this.loadFeaturedData()
  },
  methods: {
    async loadFeaturedData() {
      try {
        // Cargar servicios
        try {
          const servicesRes = await ServiceService.getAll()
          this.featuredServices = servicesRes.data.slice(0, 3)
          this.servicesLoaded = true
        } catch (error) {
          console.warn('Error loading services:', error.message)
          this.featuredServices = []
          this.servicesLoaded = true
        }
        
        // Cargar barberos
        try {
          const barbersRes = await BarberService.getAll()
          this.featuredBarbers = barbersRes.data.slice(0, 3)
          this.barbersLoaded = true
        } catch (error) {
          console.warn('Error loading barbers:', error.message)
          this.featuredBarbers = []
          this.barbersLoaded = true
        }
      } catch (error) {
        console.error('Error loading featured data:', error)
        this.servicesLoaded = true
        this.barbersLoaded = true
      }
    },
    getBarberInitials(name) {
      if (!name) return 'B'
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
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

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>