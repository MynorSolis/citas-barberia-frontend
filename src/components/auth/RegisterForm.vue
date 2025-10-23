<template>
  <form @submit.prevent="handleSubmit">
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
    
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="name" class="form-label">Nombre Completo</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-person"></i></span>
          <input
            type="text"
            class="form-control"
            id="name"
            v-model="userData.name"
            required
            placeholder="Tu nombre completo"
            :class="{ 'is-invalid': errors.name }"
          >
          <div v-if="errors.name" class="invalid-feedback">
            {{ errors.name }}
          </div>
        </div>
      </div>
      
      <div class="col-md-6 mb-3">
        <label for="phone" class="form-label">Teléfono</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-telephone"></i></span>
          <input
            type="tel"
            class="form-control"
            id="phone"
            v-model="userData.phone"
            required
            placeholder="Tu número de teléfono"
            :class="{ 'is-invalid': errors.phone }"
          >
          <div v-if="errors.phone" class="invalid-feedback">
            {{ errors.phone }}
          </div>
        </div>
      </div>
    </div>
    
    <div class="mb-3">
      <label for="email" class="form-label">Email</label>
      <div class="input-group">
        <span class="input-group-text"><i class="bi bi-envelope"></i></span>
        <input
          type="email"
          class="form-control"
          id="email"
          v-model="userData.email"
          required
          placeholder="tu@email.com"
          :class="{ 'is-invalid': errors.email }"
        >
        <div v-if="errors.email" class="invalid-feedback">
          {{ errors.email }}
        </div>
      </div>
    </div>
    
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="password" class="form-label">Contraseña</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-lock"></i></span>
          <input
            type="password"
            class="form-control"
            id="password"
            v-model="userData.password"
            required
            placeholder="Mínimo 6 caracteres"
            :class="{ 'is-invalid': errors.password }"
          >
          <div v-if="errors.password" class="invalid-feedback">
            {{ errors.password }}
          </div>
        </div>
      </div>
      
      <div class="col-md-6 mb-4">
        <label for="confirmPassword" class="form-label">Confirmar Contraseña</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
          <input
            type="password"
            class="form-control"
            id="confirmPassword"
            v-model="userData.confirmPassword"
            required
            placeholder="Repite tu contraseña"
            :class="{ 'is-invalid': errors.confirmPassword }"
          >
          <div v-if="errors.confirmPassword" class="invalid-feedback">
            {{ errors.confirmPassword }}
          </div>
        </div>
      </div>
    </div>
    
    <div class="form-check mb-4">
      <input
        class="form-check-input"
        type="checkbox"
        id="terms"
        v-model="userData.agreeTerms"
        :class="{ 'is-invalid': errors.agreeTerms }"
      >
      <label class="form-check-label" for="terms">
        Acepto los <a href="#" class="text-decoration-none">términos y condiciones</a>
      </label>
      <div v-if="errors.agreeTerms" class="invalid-feedback d-block">
        {{ errors.agreeTerms }}
      </div>
    </div>
    
    <button type="submit" class="btn btn-success w-100 py-2 mb-3" :disabled="loading">
      <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
      {{ loading ? 'Registrando...' : 'Crear Cuenta' }}
    </button>
    
    <div class="text-center">
      <p class="mb-0">¿Ya tienes cuenta? 
        <router-link to="/login" class="text-success text-decoration-none fw-semibold">
          Inicia sesión aquí
        </router-link>
      </p>
    </div>
  </form>
</template>

<script>
export default {
  name: 'RegisterForm',
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    },
    success: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      userData: {
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
      },
      errors: {
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: ''
      }
    }
  },
  computed: {
    errorMessage() {
      return this.error || ''
    },
    successMessage() {
      return this.success || ''
    }
  },
  watch: {
    error(newError) {
      if (newError) {
        this.clearErrors()
      }
    }
  },
  methods: {
    validateForm() {
      this.clearErrors()
      let isValid = true

      if (!this.userData.name) {
        this.errors.name = 'El nombre es requerido'
        isValid = false
      } else if (this.userData.name.length < 2) {
        this.errors.name = 'El nombre debe tener al menos 2 caracteres'
        isValid = false
      }

      if (!this.userData.phone) {
        this.errors.phone = 'El teléfono es requerido'
        isValid = false
      } else if (!this.isValidPhone(this.userData.phone)) {
        this.errors.phone = 'Ingresa un teléfono válido'
        isValid = false
      }

      if (!this.userData.email) {
        this.errors.email = 'El email es requerido'
        isValid = false
      } else if (!this.isValidEmail(this.userData.email)) {
        this.errors.email = 'Ingresa un email válido'
        isValid = false
      }

      if (!this.userData.password) {
        this.errors.password = 'La contraseña es requerida'
        isValid = false
      } else if (this.userData.password.length < 6) {
        this.errors.password = 'La contraseña debe tener al menos 6 caracteres'
        isValid = false
      }

      if (!this.userData.confirmPassword) {
        this.errors.confirmPassword = 'Confirma tu contraseña'
        isValid = false
      } else if (this.userData.password !== this.userData.confirmPassword) {
        this.errors.confirmPassword = 'Las contraseñas no coinciden'
        isValid = false
      }


      if (!this.userData.agreeTerms) {
        this.errors.agreeTerms = 'Debes aceptar los términos y condiciones'
        isValid = false
      }

      return isValid
    },
    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    },
    isValidPhone(phone) {

      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/
      return phoneRegex.test(phone)
    },
    clearErrors() {
      this.errors = {
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: ''
      }
    },
    handleSubmit() {
      if (this.validateForm()) {

        const { confirmPassword, ...submitData } = this.userData
        this.$emit('submit', submitData)
      }
    }
  }
}
</script>

<style scoped>
.input-group-text {
  background-color: #f8f9fa;
}

.form-control.is-invalid {
  border-color: #dc3545;
}

.invalid-feedback {
  display: block;
}

.form-check-input.is-invalid {
  border-color: #dc3545;
}
</style>