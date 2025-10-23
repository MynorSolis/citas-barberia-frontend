<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo y título -->
      <div class="text-center">
        <div class="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Recuperar Contraseña</h2>
        <p class="text-gray-600">Te enviaremos instrucciones a tu correo electrónico</p>
      </div>

      <!-- Formulario -->
      <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <!-- Mensaje de éxito -->
        <div v-if="successMessage" class="bg-green-50 border border-green-200 rounded-lg p-4">
          <div class="flex">
            <svg class="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <p class="text-green-800 text-sm font-medium">{{ successMessage }}</p>
              <p class="text-green-700 text-xs mt-1">Revisa tu bandeja de entrada y spam.</p>
            </div>
          </div>
        </div>

        <!-- Mensaje de error -->
        <div v-if="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-4">
          <div class="flex">
            <svg class="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p class="text-red-800 text-sm">{{ errorMessage }}</p>
          </div>
        </div>

        <form v-if="!successMessage" @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
                </svg>
              </div>
              <input
                type="email"
                id="email"
                v-model="email"
                required
                class="form-input pl-10"
                placeholder="tu@email.com"
              >
            </div>
            <p class="mt-2 text-sm text-gray-500">
              Ingresa el correo electrónico asociado a tu cuenta
            </p>
          </div>

          <!-- Botón de envío -->
          <button
            type="submit"
            :disabled="loading"
            class="btn btn-primary w-full py-3"
          >
            <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ loading ? 'Enviando...' : 'Enviar instrucciones' }}
          </button>
        </form>

        <!-- Link para volver -->
        <div v-if="successMessage" class="text-center">
          <router-link to="/login" class="btn btn-primary w-full py-3">
            Volver al inicio de sesión
          </router-link>
        </div>

        <!-- Divider -->
        <div v-if="!successMessage" class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">o</span>
          </div>
        </div>

        <!-- Link a login -->
        <div v-if="!successMessage" class="text-center">
          <router-link to="/login" class="btn btn-secondary w-full py-3">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Volver al inicio de sesión
          </router-link>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center text-sm text-gray-600">
        <p>¿Necesitas ayuda? <a href="#" class="text-blue-600 hover:text-blue-800 font-medium hover:underline">Contacta soporte</a></p>
      </div>
    </div>
  </div>
</template>

<script>
import AuthService from '../services/auth'
import AlertService from '../utils/alertService'

export default {
  name: 'ForgotPassword',
  data() {
    return {
      email: '',
      loading: false,
      errorMessage: '',
      successMessage: ''
    }
  },
  methods: {
    async handleSubmit() {
      this.loading = true
      this.errorMessage = ''
      this.successMessage = ''

      try {
        await AuthService.forgotPassword(this.email)
        
        await AlertService.success(
          '¡Correo enviado!',
          'Revisa tu bandeja de entrada para restablecer tu contraseña. Si no lo encuentras, revisa la carpeta de spam.'
        )
        
        this.successMessage = '¡Correo enviado! Revisa tu bandeja de entrada para restablecer tu contraseña.'
        this.email = ''
      } catch (error) {
        const message = error.response?.data?.message || 
          'No se pudo enviar el correo. Verifica que el email sea correcto.'
        
        this.errorMessage = message
        
        await AlertService.error(message)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>