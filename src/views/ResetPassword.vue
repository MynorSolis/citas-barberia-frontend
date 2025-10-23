<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo y título -->
      <div class="text-center">
        <div class="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Nueva Contraseña</h2>
        <p class="text-gray-600">Ingresa tu nueva contraseña segura</p>
      </div>

      <!-- Formulario -->
      <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <!-- Mensaje de error -->
        <div v-if="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-4">
          <div class="flex">
            <svg class="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p class="text-red-800 text-sm">{{ errorMessage }}</p>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Nueva Contraseña -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Nueva Contraseña
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <input
                type="password"
                id="password"
                v-model="password"
                required
                minlength="6"
                class="form-input pl-10"
                placeholder="Mínimo 6 caracteres"
              >
            </div>
          </div>

          <!-- Confirmar Contraseña -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
              Confirmar Nueva Contraseña
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <input
                type="password"
                id="confirmPassword"
                v-model="confirmPassword"
                required
                class="form-input pl-10"
                placeholder="Repite tu nueva contraseña"
              >
            </div>
          </div>

          <!-- Requisitos de contraseña -->
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p class="text-xs font-medium text-blue-900 mb-2">Tu contraseña debe tener:</p>
            <ul class="text-xs text-blue-800 space-y-1">
              <li class="flex items-center">
                <svg class="w-3 h-3 mr-2" :class="password.length >= 6 ? 'text-green-500' : 'text-gray-400'" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Al menos 6 caracteres
              </li>
              <li class="flex items-center">
                <svg class="w-3 h-3 mr-2" :class="password === confirmPassword && password.length > 0 ? 'text-green-500' : 'text-gray-400'" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Las contraseñas coinciden
              </li>
            </ul>
          </div>

          <!-- Botón de envío -->
          <button
            type="submit"
            :disabled="loading || password !== confirmPassword || password.length < 6"
            class="btn btn-primary w-full py-3"
          >
            <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ loading ? 'Restableciendo...' : 'Restablecer Contraseña' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AuthService from '../services/auth'
import AlertService from '../utils/alertService'

export default {
  name: 'ResetPassword',
  props: {
    token: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      password: '',
      confirmPassword: '',
      loading: false,
      errorMessage: ''
    }
  },
  methods: {
    async handleSubmit() {
      if (this.password !== this.confirmPassword) {
        this.errorMessage = 'Las contraseñas no coinciden'
        await AlertService.error('Las contraseñas no coinciden')
        return
      }

      if (this.password.length < 6) {
        this.errorMessage = 'La contraseña debe tener al menos 6 caracteres'
        await AlertService.error('La contraseña debe tener al menos 6 caracteres')
        return
      }

      this.loading = true
      this.errorMessage = ''

      try {

        await AuthService.resetPassword(this.token, this.password)
        
        await AlertService.success(
          '¡Contraseña restablecida!',
          'Tu contraseña ha sido cambiada correctamente. Ahora puedes iniciar sesión con tu nueva contraseña.'
        )
        
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)
      } catch (error) {
        const message = error.response?.data?.message || 
          'El enlace ha expirado o no es válido. Solicita uno nuevo.'
        
        this.errorMessage = message
        
        await AlertService.error(message)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>