<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Mi Perfil</h1>
            <p class="text-sm text-gray-600 mt-1">Gestiona tu información personal y preferencias</p>
          </div>
          <div class="flex items-center space-x-3">
            <div class="flex items-center px-3 py-2 bg-blue-50 rounded-lg border border-blue-200">
              <svg class="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
              <span class="text-sm font-medium text-blue-700">{{ userRoleDisplay }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <!-- Avatar Card -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6 text-center">
              <div class="relative inline-block mb-4">
                <div class="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <span v-if="!user?.avatar" class="text-white text-4xl font-bold">{{ userInitials }}</span>
                  <img v-else :src="user.avatar" :alt="user.name" class="w-full h-full rounded-full object-cover">
                </div>
                <label for="avatarUpload" class="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <input type="file" id="avatarUpload" ref="avatarInput" @change="uploadAvatar" accept="image/*" class="hidden">
                </label>
              </div>
              
              <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ user?.name || 'Usuario' }}</h3>
              <p class="text-gray-600 text-sm mb-3">{{ user?.email }}</p>
              <p class="text-gray-500 text-sm">{{ user?.phone || 'Teléfono no especificado' }}</p>
            </div>
          </div>

          <!-- Estadísticas Card -->
          <div v-if="!isAdmin" class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
            <div class="p-6">
              <h4 class="text-lg font-semibold text-gray-900 mb-4">Estadísticas</h4>
              
              <!-- Estadísticas para CLIENTE -->
              <div v-if="isClient" class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Citas Totales</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.totalAppointments || 0 }}</span>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Completadas</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.completedAppointments || 0 }}</span>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Calificación Prom.</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.averageRating || 'N/A' }}</span>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Barberos Visitados</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.barbersVisited || 0 }}</span>
                </div>
              </div>

              <!-- Estadísticas para BARBERO -->
              <div v-else-if="isBarber" class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Citas Hoy</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.todayAppointments || 0 }}</span>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Citas Completadas</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">{{ stats.completedAppointments || 0 }}</span>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Calificación</span>
                  </div>
                 
                  <div class="flex items-center">
                    <span class="text-lg font-bold text-gray-900">{{ barberRating || 'N/A' }}</span>
                    <span class="text-xs text-gray-500 ml-1">({{ barberRatingsCount }})</span>
                  </div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-600">Ingreso Total</span>
                  </div>
                  <span class="text-lg font-bold text-gray-900">Q{{ stats.totalEarnings || 0 }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contenido -->
        <div class="lg:col-span-3">
          <!-- Tabs Navigation -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            <nav class="flex space-x-8 px-6" aria-label="Tabs">
              <button
                @click="activeTab = 'profile'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'profile'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                <svg :class="['w-5 h-5 mr-2 inline', activeTab === 'profile' ? 'text-blue-600' : 'text-gray-400']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
                Información Personal
              </button>
              
              <button
                @click="activeTab = 'security'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'security'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                <svg :class="['w-5 h-5 mr-2 inline', activeTab === 'security' ? 'text-blue-600' : 'text-gray-400']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
                Seguridad
              </button>
            </nav>
          </div>

          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'" class="space-y-6">
            <!-- Información Personal -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h3 class="text-lg font-semibold text-gray-900">Información Personal</h3>
              </div>
              <div class="p-6">
                <form @submit.prevent="updateProfile" class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                      <input
                        type="text"
                        v-model="profileData.name"
                        required
                        class="form-input"
                        placeholder="Tu nombre completo"
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                      <input
                        type="tel"
                        v-model="profileData.phone"
                        required
                        class="form-input"
                        placeholder="Tu número de teléfono"
                      >
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                    <input
                      type="email"
                      v-model="profileData.email"
                      required
                      class="form-input"
                      placeholder="tu@email.com"
                    >
                  </div>

                  <!-- Información Profesional para Barberos -->
                  <div v-if="isBarber" class="pt-6 border-t border-gray-200">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Información Profesional</h4>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Especialidad</label>
                        <input
                          type="text"
                          v-model="barberProfileData.specialty"
                          class="form-input"
                          placeholder="Ej: Cortes clásicos y modernos"
                        >
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Años de Experiencia</label>
                        <input
                          type="number"
                          v-model="barberProfileData.experience"
                          min="0"
                          class="form-input"
                          placeholder="Ej: 3"
                        >
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Descripción Profesional</label>
                      <textarea
                        v-model="barberProfileData.description"
                        rows="4"
                        class="form-input"
                        placeholder="Describe tus habilidades, especialidades y enfoque profesional..."
                      ></textarea>
                    </div>
                  </div>

                  <div class="flex items-center justify-end pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      :disabled="profileUpdating"
                      class="btn btn-primary"
                    >
                      <svg v-if="profileUpdating" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {{ profileUpdating ? 'Guardando...' : 'Guardar Cambios' }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>


          <!-- Security Tab -->
          <div v-if="activeTab === 'security'" class="space-y-6">
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h3 class="text-lg font-semibold text-gray-900">Cambiar Contraseña</h3>
              </div>
              <div class="p-6">
                <form @submit.prevent="changePassword" class="space-y-6">
                  <!-- Contraseña Actual -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Contraseña Actual</label>
                    <div class="relative">
                      <input
                        :type="showCurrentPassword ? 'text' : 'password'"
                        v-model="passwordData.currentPassword"
                        required
                        class="form-input pr-10"
                        placeholder="Ingresa tu contraseña actual"
                      >
                      <button
                        type="button"
                        @click="toggleCurrentPasswordVisibility"
                        class="absolute inset-y-0 right-0 pr-3 flex items-center"
                        tabindex="-1"
                      >
                        <svg v-if="!showCurrentPassword" class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <svg v-else class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <!-- Nueva Contraseña -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Nueva Contraseña</label>
                    <div class="relative">
                      <input
                        :type="showNewPassword ? 'text' : 'password'"
                        v-model="passwordData.newPassword"
                        required
                        class="form-input pr-10"
                        placeholder="Mínimo 6 caracteres"
                      >
                      <button
                        type="button"
                        @click="toggleNewPasswordVisibility"
                        class="absolute inset-y-0 right-0 pr-3 flex items-center"
                        tabindex="-1"
                      >
                        <svg v-if="!showNewPassword" class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <svg v-else class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <!-- Confirmar Nueva Contraseña -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar Nueva Contraseña</label>
                    <div class="relative">
                      <input
                        :type="showConfirmPassword ? 'text' : 'password'"
                        v-model="passwordData.confirmPassword"
                        required
                        class="form-input pr-10"
                        placeholder="Repite tu nueva contraseña"
                      >
                      <button
                        type="button"
                        @click="toggleConfirmPasswordVisibility"
                        class="absolute inset-y-0 right-0 pr-3 flex items-center"
                        tabindex="-1"
                      >
                        <svg v-if="!showConfirmPassword" class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <svg v-else class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div class="flex items-center justify-end pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      :disabled="passwordUpdating"
                      class="btn btn-primary"
                    >
                      <svg v-if="passwordUpdating" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {{ passwordUpdating ? 'Cambiando...' : 'Cambiar Contraseña' }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <!-- Próximas citas -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h3 class="text-lg font-semibold text-gray-900">Próximas Citas</h3>
              <router-link to="/appointments" class="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                Ver todas
              </router-link>
            </div>
            <div class="p-6">
              <div v-if="upcomingAppointments.length === 0" class="text-center py-8">
                <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <h4 class="text-lg font-medium text-gray-900 mb-2">No tienes citas programadas</h4>
                <p class="text-gray-600 mb-4">Reserva tu primera cita y luce tu mejor estilo</p>
                <router-link to="/barbers" class="btn btn-primary">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Reservar Cita
                </router-link>
              </div>

              <div v-else class="space-y-4">
                <div v-for="appointment in upcomingAppointments.slice(0, 3)" :key="appointment._id" 
                     class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div class="flex items-center justify-between">
                    <div class="flex-1">
                      <div class="flex items-center space-x-3 mb-2">
                        <h4 class="text-sm font-semibold text-gray-900">{{ formatDate(appointment.date) }}</h4>
                        <span :class="getStatusBadgeClasses(appointment.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                          {{ getStatusText(appointment.status) }}
                        </span>
                      </div>
                      <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                        <div class="flex items-center">
                          <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          {{ appointment.startTime }} - {{ calculateEndTime(appointment) }}
                        </div>
                        <div class="flex items-center">
                          <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                          </svg>
                          {{ appointment.barber.user.name }}
                        </div>
                        <div class="flex items-center">
                          <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
                          </svg>
                          {{ appointment.service.name }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import AppointmentService from '../services/appointments'
import StatsService from '../services/stats'
import BarberService from '../services/barbers'
import AlertService from '../utils/alertService'

export default {
  name: 'Profile',
  data() {
    return {
      activeTab: 'profile',
      profileData: {
        name: '',
        email: '',
        phone: ''
      },
      barberProfileData: {
        specialty: '',
        description: '',
        experience: 0
      },
      passwordData: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      profileUpdating: false,
      passwordUpdating: false,
      showCurrentPassword: false,
      showNewPassword: false,
      showConfirmPassword: false,
      stats: {
        // Estadísticas para Cliente
        totalAppointments: 0,
        completedAppointments: 0,
        averageRating: 0,
        barbersVisited: 0,
        
        // Estadísticas para Barbero
        todayAppointments: 0,
        rating: 0,
        ratingsCount: 0,
        completedAppointmentsBarber: 0,
        totalEarnings: 0,
        weeklyAppointments: 0,
        
        // Estadísticas para Admin
        totalUsers: 0,
        confirmedAppointments: 0,
        completedAppointmentsAdmin: 0,
        totalRevenue: 0
      },
      upcomingAppointments: [],
      loadingStats: false
    }
  },
  computed: {
    ...mapGetters(['user', 'isAdmin', 'isBarber', 'isClient']),
    userInitials() {
      if (!this.user || !this.user.name) return 'U'
      return this.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },
    userRoleDisplay() {
      const roleMap = {
        'admin': 'Administrador',
        'barber': 'Barbero',
        'client': 'Cliente'
      }
      return roleMap[this.user?.role] || this.user?.role || 'Usuario'
    },

    barberRating() {
      if (this.isBarber && this.user?.barberProfile) {
        return this.user.barberProfile.rating || 0
      }
      return this.stats.rating || 0
    },
    barberRatingsCount() {
      if (this.isBarber && this.user?.barberProfile) {
        return this.user.barberProfile.ratingsCount || 0
      }
      return this.stats.ratingsCount || 0
    }
  },
  watch: {
    user: {
      immediate: true,
      handler(newUser) {
        if (newUser) {
          this.profileData = { ...newUser }
          if (this.isBarber) {
            this.loadBarberProfile()
            this.loadBarberStats() 
          }
        }
      }
    }
  },
  async mounted() {
    await this.loadUserData()
    await this.loadStatsByRole()
  },
  methods: {
    ...mapActions({
      updateUserProfile: 'updateProfile',
      changeUserPassword: 'changePassword'
    }),

    toggleCurrentPasswordVisibility() {
    this.showCurrentPassword = !this.showCurrentPassword
    },
    toggleNewPasswordVisibility() {
      this.showNewPassword = !this.showNewPassword
    },
    toggleConfirmPasswordVisibility() {
      this.showConfirmPassword = !this.showConfirmPassword
    },
    
    async loadBarberProfile() {
      try {
        const response = await BarberService.getMyProfile()
        this.barberProfileData = {
          specialty: response.data.specialty || '',
          description: response.data.description || '',
          experience: response.data.experience || 0
        }
        
  
        if (response.data.rating !== undefined) {
          this.stats.rating = response.data.rating
        }
        if (response.data.ratingsCount !== undefined) {
          this.stats.ratingsCount = response.data.ratingsCount
        }
        
      } catch (error) {
        console.error('Error loading barber profile:', error)
        this.barberProfileData = {
          specialty: 'Cortes de cabello',
          description: 'Barbero profesional dedicado a brindar el mejor servicio.',
          experience: 0
        }
      }
    },


    async loadBarberStats() {
      this.loadingStats = true
      try {

        const statsResponse = await StatsService.getBarberDetailedStats(this.user._id)
        
        if (statsResponse.data) {
          this.stats = {
            ...this.stats,
            ...statsResponse.data,

            rating: statsResponse.data.rating || this.user?.barberProfile?.rating || 0,
            ratingsCount: statsResponse.data.ratingsCount || this.user?.barberProfile?.ratingsCount || 0
          }
        }
      } catch (error) {
        console.error('Error loading detailed barber stats:', error)

        await this.loadBasicBarberStats()
      } finally {
        this.loadingStats = false
      }
    },


    async loadBasicBarberStats() {
      try {
        const appointmentsRes = await AppointmentService.getMyBarberAppointments()
        const appointments = appointmentsRes.data
        
        const today = new Date().toISOString().split('T')[0]
        

        this.stats.todayAppointments = appointments.filter(app => 
          app.date === today
        ).length
        
        this.stats.completedAppointments = appointments.filter(app => 
          app.status === 'completed'
        ).length
        
        this.stats.totalEarnings = appointments
          .filter(app => app.status === 'completed')
          .reduce((total, app) => total + (app.service?.price || 0), 0)
        

        if (this.user?.barberProfile) {
          this.stats.rating = this.user.barberProfile.rating || 0
          this.stats.ratingsCount = this.user.barberProfile.ratingsCount || 0
        }
        
      } catch (error) {
        console.error('Error in basic barber stats:', error)
      }
    },

    async loadUserData() {
      try {
        let appointmentsRes
        if (this.isBarber) {
          appointmentsRes = await AppointmentService.getMyBarberAppointments()
        } else {
          appointmentsRes = await AppointmentService.getUserAppointments()
        }
        
        const appointments = appointmentsRes.data
        
        this.upcomingAppointments = appointments.filter(a => 
          a.status !== 'cancelled' && a.status !== 'completed' &&
          new Date(a.date) >= new Date().setHours(0, 0, 0, 0)
        ).sort((a, b) => new Date(a.date) - new Date(b.date))
        

        if (this.isClient) {
          this.stats.totalAppointments = appointments.length
          this.stats.completedAppointments = appointments.filter(a => a.status === 'completed').length
          this.stats.barbersVisited = new Set(appointments.map(a => a.barber._id)).size
          
          const ratedAppointments = appointments.filter(a => a.rating)
          if (ratedAppointments.length > 0) {
            this.stats.averageRating = parseFloat(
              (ratedAppointments.reduce((sum, a) => sum + a.rating, 0) / ratedAppointments.length).toFixed(1)
            )
          }
        }
      } catch (error) {
        console.error('Error loading user data:', error)
        this.showToast('error', 'Error al cargar los datos del usuario')
      }
    },

    async loadStatsByRole() {
      try {
        if (this.isClient) {
          await this.loadClientStats()
        } else if (this.isBarber) {

          console.log('Barber stats loaded from profile watcher')
        } else if (this.isAdmin) {
          await this.loadAdminStats()
        }
      } catch (error) {
        console.error('Error loading role-specific stats:', error)
        this.showToast('error', 'Error al cargar estadísticas')
      }
    },

    async loadClientStats() {
      try {

        const response = await StatsService.getClientStats()
        if (response.data) {
          this.stats = { ...this.stats, ...response.data }
        } else {

          await this.loadClientStatsFallback()
        }
      } catch (error) {
        console.warn('Using fallback client stats:', error)
        await this.loadClientStatsFallback()
      }
    },

    async loadClientStatsFallback() {
      try {
        const appointmentsRes = await AppointmentService.getUserAppointments()
        const appointments = appointmentsRes.data
        
        this.stats.totalAppointments = appointments.length
        this.stats.completedAppointments = appointments.filter(a => a.status === 'completed').length
        this.stats.barbersVisited = new Set(appointments.map(a => a.barber._id)).size
        
        const ratedAppointments = appointments.filter(a => a.rating)
        if (ratedAppointments.length > 0) {
          this.stats.averageRating = parseFloat(
            (ratedAppointments.reduce((sum, a) => sum + a.rating, 0) / ratedAppointments.length).toFixed(1)
          )
        }
      } catch (error) {
        console.error('Error in client stats fallback:', error)
      }
    },

    async loadAdminStats() {
      try {
        const response = await StatsService.getAdminStats()
        if (response.data) {
          this.stats = { ...this.stats, ...response.data }
        } else {
          await this.loadAdminStatsFallback()
        }
      } catch (error) {
        console.warn('Using fallback admin stats:', error)
        await this.loadAdminStatsFallback()
      }
    },

    async loadAdminStatsFallback() {
      try {

        this.stats.totalUsers = 150
        this.stats.confirmedAppointments = 45
        this.stats.completedAppointments = 120
        this.stats.totalRevenue = 12500
      } catch (error) {
        console.error('Error in admin stats fallback:', error)
      }
    },
    
    async updateProfile() {
      this.profileUpdating = true
      try {

        const userUpdatePayload = {
          name: this.profileData.name,
          email: this.profileData.email,
          phone: this.profileData.phone
        }
        
        await this.$store.dispatch('updateProfile', userUpdatePayload)
        

        if (this.isBarber) {
          await BarberService.updateProfile(this.barberProfileData)

          await this.loadBarberStats()
        }
        
        await AlertService.success('Perfil Actualizado', 'Los cambios se han guardado correctamente')
        

        await this.$store.dispatch('getProfile')
        
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al actualizar perfil')
        await AlertService.error(errorMessage)
      } finally {
        this.profileUpdating = false
      }
    },

    async changePassword() {
      this.passwordUpdating = true
      try {
        if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
          throw new Error('Las contraseñas no coinciden')
        }

        if (this.passwordData.newPassword.length < 6) {
          throw new Error('La contraseña debe tener al menos 6 caracteres')
        }

        await this.$store.dispatch('changePassword', {
          currentPassword: this.passwordData.currentPassword,
          newPassword: this.passwordData.newPassword
        })

        await AlertService.success('Contraseña Actualizada', 'Tu contraseña ha sido cambiada exitosamente')
        

        this.passwordData = {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }
      } catch (error) {
        const errorMessage = this.getErrorMessage(error, 'Error al cambiar contraseña')
        await AlertService.error(errorMessage)
      } finally {
        this.passwordUpdating = false
      }
    },
    
    uploadAvatar() {
      this.showToast('info', 'Funcionalidad de subida de avatar en desarrollo')
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('es-ES', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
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
      const badgeMap = {
        'pending': 'bg-amber-100 text-amber-800',
        'confirmed': 'bg-green-100 text-green-800',
        'completed': 'bg-blue-100 text-blue-800',
        'cancelled': 'bg-red-100 text-red-800'
      }
      return badgeMap[status] || 'bg-gray-100 text-gray-800'
    },
    
    calculateEndTime(appointment) {
      if (!appointment || !appointment.service || !appointment.startTime) {
        return 'N/A'
      }
      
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

<style scoped>
.avatar-upload-btn {
  transition: all 0.2s ease-in-out;
}

.avatar-upload-btn:hover {
  transform: scale(1.05);
}

@media (prefers-reduced-motion: reduce) {
  .avatar-upload-btn {
    transition: none;
  }
  
  .avatar-upload-btn:hover {
    transform: none;
  }
}
</style>