<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p class="text-sm text-gray-600 mt-1">{{ getWelcomeDescription() }}</p>
          </div>
          <div class="flex items-center space-x-3">
            <button v-if="user && isClient" 
                    @click="showCreateModal = true"
                    class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Nueva Cita
            </button>
            <button v-else-if="user && isBarber" 
                    @click="$router.push('/barber-dashboard')"
                    class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              Ver Mis Citas
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Mensaje de bienvenida -->
      <div v-if="user" class="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg :class="getWelcomeIcon()" class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="isClient" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                <path v-else-if="isBarber" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
          </div>
          <div class="ml-4 flex-1">
            <h3 class="text-lg font-semibold text-gray-900">{{ getWelcomeMessage() }}</h3>
            <p class="text-gray-600 mt-1">{{ getWelcomeDescription() }}</p>
          </div>
        </div>
      </div>

      <!-- Estadísticas -->
      <div v-if="user" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Estadísticas para Cliente -->
        <template v-if="isClient">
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
                  <p class="text-sm font-medium text-gray-600">Citas Programadas</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.upcomingAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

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
                  <p class="text-sm font-medium text-gray-600">Citas Completadas</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.completedAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Barberos Favoritos</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.favoriteBarbers }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Próxima Cita</p>
                  <div v-if="nextAppointment">
                    <p class="text-sm font-semibold text-gray-900">{{ formatDate(nextAppointment.date) }}</p>
                    <p class="text-xs text-gray-500">{{ nextAppointment.startTime }} - {{ calculateEndTime(nextAppointment) }}</p>
                  </div>
                  <p v-else class="text-sm text-gray-500">No hay citas</p>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- Estadísticas para Barbero -->
        <template v-else-if="isBarber">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Citas Hoy</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.todayAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Calificación</p>
                  <div class="flex items-center">
                    <p class="text-2xl font-bold text-gray-900">{{ stats.rating || 'N/A' }}</p>
                    <p class="text-xs text-gray-500 ml-1">({{ stats.ratingsCount || 0 }})</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Citas Esta Semana</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.weeklyAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

                  <!-- Citas Completadas  -->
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
                <p class="text-sm font-medium text-gray-600">Citas Completadas</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.completedAppointments }}</p>
              </div>
            </div>
          </div>
        </div>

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
        </template>

        <!-- Estadísticas para Admin -->
        <template v-else-if="isAdmin">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Total Usuarios</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.totalUsers }}</p>
                </div>
              </div>
            </div>
          </div>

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
                  <p class="text-sm font-medium text-gray-600">Citas Confirmadas</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.totalConfirmedAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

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
                  <p class="text-sm font-medium text-gray-600">Citas Completadas</p>
                  <p class="text-2xl font-bold text-gray-900">{{ stats.totalCompletedAppointments }}</p>
                </div>
              </div>
            </div>
          </div>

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
                  <p class="text-xl font-bold text-gray-900">Q{{ stats.totalRevenue }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Barbero Destacado -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <svg class="h-6 w-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <p class="text-sm font-medium text-gray-600">Barbero Destacado</p>
                  <div v-if="stats.topBarber">
                    <p class="text-sm font-semibold text-gray-900">{{ stats.topBarber.name }}</p>
                    <p class="text-xs text-gray-500">{{ stats.topBarber.rating }}/5</p>
                  </div>
                  <p v-else class="text-sm text-gray-500">No hay datos</p>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- Contenido principal por rol -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Contenido para Cliente -->
        <template v-if="user && isClient">
          <div class="lg:col-span-2">
            <div v-if="upcomingAppointments.length > 0" class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 class="text-lg font-semibold text-gray-900">Tus Próximas Citas</h2>
                <router-link to="/appointments" class="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                  Ver todas
                </router-link>
              </div>
              <div class="p-6">
                <div class="space-y-4">
                  <div v-for="appointment in upcomingAppointments.slice(0, 3)" 
                       :key="appointment._id" 
                       class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <AppointmentCard 
                      :appointment="appointment" 
                      @cancel="cancelAppointment"
                      @rate="openRatingModal"
                      class="border-0 shadow-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Sin citas programadas -->
            <div v-else class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div class="p-12 text-center">
                <svg class="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-2">No tienes citas programadas</h3>
                <p class="text-gray-600 mb-6">Reserva tu primera cita y luce tu mejor estilo</p>
                <button @click="showCreateModal = true" 
                        class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Reservar Mi Primera Cita
                </button>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import AppointmentService from '../services/appointments'
import BarberService from '../services/barbers'
import ServiceService from '../services/services'
import StatsService from '../services/stats'
import AppointmentCard from '../components/appointments/AppointmentCard.vue'

export default {
  name: 'Dashboard',
  components: {
    AppointmentCard
  },
  data() {
    return {
      stats: {
        // Estadísticas para Cliente
        upcomingAppointments: 0,
        completedAppointments: 0,
        favoriteBarbers: 0,
        averageRating: 0,
        
        // Estadísticas para Barbero 
        todayAppointments: 0,
        rating: 0,
        ratingsCount: 0,
        completedAppointmentsBarber: 0, 
        totalEarnings: 0, 
        weeklyAppointments: 0,
        
        // Estadísticas para Admin
        totalUsers: 0,
        totalConfirmedAppointments: 0,
        totalCompletedAppointments: 0,
        totalRevenue: 0,
        topBarber: null
      },
      upcomingAppointments: [],
      nextAppointment: null,
      showCreateModal: false,
      barbers: [],
      services: []
    }
  },
  computed: {
    ...mapGetters(['user', 'isAdmin', 'isBarber', 'isClient'])
  },
  async mounted() {
    if (this.user) {
      
      if (this.isBarber && !this.user.barberProfile) {
        try {
          await this.$store.dispatch('getProfile') 
        } catch (error) {
          console.error('Error loading user profile:', error)
        }
      }
      await this.loadData()
    } else {
      try {
        await this.$store.dispatch('getProfile')
        await this.loadData()
      } catch (error) {
        console.error('Error loading user profile:', error)
        this.$router.push('/login')
      }
    }
  },
  methods: {
    getWelcomeIcon() {
      return ''
    },
    
    getWelcomeMessage() {
      if (!this.user || !this.user.name) {
        return 'Bienvenido'
      }
      
      const messages = {
        'client': `¡Bienvenido de nuevo, ${this.user.name}!`,
        'barber': `¡Hola, ${this.user.name}! Revisa tu agenda del día y atiende a tus clientes.`,
        'admin': `Panel de Control - ${this.user.name}`
      }
      return messages[this.user.role] || 'Bienvenido'
    },
    
    getWelcomeDescription() {
      if (!this.user || !this.user.role) {
        return 'Cargando información del usuario...'
      }
      
      const descriptions = {
        'client': 'Gestiona tus citas y descubre nuestros servicios.',
        'barber': 'Revisa tu agenda del día y atiende a tus clientes.',
        'admin': 'Supervisa el sistema y gestiona los recursos.'
      }
      return descriptions[this.user.role] || 'Bienvenido al sistema'
    },
    
    async loadData() {
      if (!this.user) return
      
      try {
        const [barbersRes, servicesRes] = await Promise.all([
          BarberService.getAll(),
          ServiceService.getAll()
        ])
        
        this.barbers = barbersRes.data
        this.services = servicesRes.data
        
        if (this.isClient) {
          await this.loadClientData()
        } else if (this.isBarber) {
          await this.loadBarberData()
        } else if (this.isAdmin) {
          await this.loadAdminData()
        }
        
      } catch (error) {
        console.error('Error loading dashboard data:', error)
        this.showToast('error', 'Error al cargar los datos del dashboard')
      }
    },
    
    async loadClientData() {
      try {
        const [appointmentsRes, statsRes] = await Promise.all([
          AppointmentService.getUserAppointments(),
          StatsService.getClientStats()
        ])
        
        const appointments = appointmentsRes.data
        
        this.upcomingAppointments = appointments.filter(a => 
          a.status !== 'cancelled' && a.status !== 'completed' &&
          new Date(a.date) >= new Date().setHours(0, 0, 0, 0)
        ).sort((a, b) => new Date(a.date) - new Date(b.date))
        
        this.nextAppointment = this.upcomingAppointments.length > 0 ? this.upcomingAppointments[0] : null
        
        this.stats.upcomingAppointments = statsRes.data.upcomingAppointments || 0
        this.stats.completedAppointments = statsRes.data.completedAppointments || 0
        this.stats.favoriteBarbers = statsRes.data.favoriteBarbers || 0
        this.stats.averageRating = statsRes.data.averageRating || 0
        
      } catch (error) {
        console.error('Error loading client data:', error)
        this.showToast('error', 'Error al cargar datos del cliente')
        
        await this.loadClientDataFallback()
      }
    },

    async loadClientDataFallback() {
      try {
        const appointmentsRes = await AppointmentService.getUserAppointments()
        const appointments = appointmentsRes.data
        
        this.upcomingAppointments = appointments.filter(a => 
          a.status !== 'cancelled' && a.status !== 'completed' &&
          new Date(a.date) >= new Date().setHours(0, 0, 0, 0)
        ).sort((a, b) => new Date(a.date) - new Date(b.date))
        
        this.nextAppointment = this.upcomingAppointments.length > 0 ? this.upcomingAppointments[0] : null
        

        this.stats.upcomingAppointments = this.upcomingAppointments.length
        this.stats.completedAppointments = appointments.filter(a => a.status === 'completed').length
        this.stats.favoriteBarbers = new Set(appointments.map(a => a.barber._id)).size
        
        const ratedAppointments = appointments.filter(a => a.rating)
        this.stats.averageRating = ratedAppointments.length > 0
          ? parseFloat((ratedAppointments.reduce((sum, a) => sum + a.rating, 0) / ratedAppointments.length).toFixed(1))
          : 0
          
      } catch (error) {
        console.error('Error in fallback client data:', error)
      }
    },

    async loadBarberData() {
      try {

        const statsRes = await StatsService.getBarberStats()
        

        this.stats.todayAppointments = statsRes.data.todayAppointments || 0
        this.stats.weeklyAppointments = statsRes.data.weeklyAppointments || 0
        
        
        this.stats.rating = statsRes.data.rating || this.user?.barberProfile?.rating || 0
        this.stats.ratingsCount = statsRes.data.ratingsCount || this.user?.barberProfile?.ratingsCount || 0
        
        this.stats.completedAppointments = statsRes.data.completedAppointments || 0
        this.stats.totalEarnings = statsRes.data.totalEarnings || 0
        
      } catch (error) {
        console.error('Error loading barber data:', error)
        this.showToast('error', 'Error al cargar estadísticas del barbero')
        

        await this.loadBarberDataFallback()
      }
    },

    async loadBarberDataFallback() {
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
    
    // Ingreso total de todas las citas completadas
    this.stats.totalEarnings = appointments
      .filter(app => app.status === 'completed')
      .reduce((total, app) => total + (app.service?.price || 0), 0)
    
    if (this.user?.barberProfile) {
      this.stats.rating = this.user.barberProfile.rating || 0
      this.stats.ratingsCount = this.user.barberProfile.ratingsCount || 0
    } else {

      try {
        const barberProfile = await BarberService.getMyProfile()
        this.stats.rating = barberProfile.data.rating || 0
        this.stats.ratingsCount = barberProfile.data.ratingsCount || 0
      } catch (profileError) {
        console.warn('No se pudo obtener el perfil del barbero:', profileError)
        this.stats.rating = 0
        this.stats.ratingsCount = 0
      }
    }
    
    // Citas de la semana
    const startOfWeek = new Date()
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())
    startOfWeek.setHours(0, 0, 0, 0)
    
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 7)
    
    this.stats.weeklyAppointments = appointments.filter(app => {
      const appointmentDate = new Date(app.date)
      return appointmentDate >= startOfWeek && appointmentDate < endOfWeek
    }).length
    
  } catch (error) {
    console.error('Error in fallback barber data:', error)

    this.stats.rating = 0
    this.stats.ratingsCount = 0
    this.stats.completedAppointments = 0
    this.stats.totalEarnings = 0
    this.stats.todayAppointments = 0
    this.stats.weeklyAppointments = 0
  }
},



    async loadAdminData() {
      try {
        const statsRes = await StatsService.getAdminStats()
        
        this.stats.totalUsers = statsRes.data.totalUsers || 0
        this.stats.totalConfirmedAppointments = statsRes.data.totalConfirmedAppointments || 0
        this.stats.totalCompletedAppointments = statsRes.data.totalCompletedAppointments || 0
        this.stats.totalRevenue = statsRes.data.totalRevenue || 0
        this.stats.topBarber = statsRes.data.topBarber || null
        
      } catch (error) {
        console.error('Error loading admin data:', error)
        this.showToast('error', 'Error al cargar estadísticas de administrador')
        

        await this.loadAdminDataFallback()
      }
    },

    async loadAdminDataFallback() {
      try {
        const [usersRes, appointmentsRes, barbersRes] = await Promise.all([
          this.$store.dispatch('getAllUsers'),
          AppointmentService.getAll(),
          BarberService.getAll()
        ])
        
        const appointments = appointmentsRes.data
        const barbers = barbersRes.data
        
        // Calcular estadísticas 
        this.stats.totalUsers = usersRes.data?.length || 0
        this.stats.totalConfirmedAppointments = appointments.filter(a => a.status === 'confirmed').length
        this.stats.totalCompletedAppointments = appointments.filter(a => a.status === 'completed').length
        
        // Calcular ingresos totales
        this.stats.totalRevenue = appointments
          .filter(a => a.status === 'completed')
          .reduce((total, apt) => total + (apt.service?.price || 0), 0)
        
        // Encontrar barbero con mejor rating
        const barbersWithRating = barbers.filter(b => b.rating > 0)
        if (barbersWithRating.length > 0) {
          const topBarber = barbersWithRating.reduce((prev, current) => 
            (prev.rating > current.rating) ? prev : current
          )
          this.stats.topBarber = {
            name: topBarber.user?.name || 'Barbero',
            rating: topBarber.rating
          }
        }
        
      } catch (error) {
        console.error('Error in fallback admin data:', error)
      }
    },
    
    async cancelAppointment(id) {
      if (!confirm('¿Estás seguro de que quieres cancelar esta cita?')) return
      
      try {
        await AppointmentService.cancel(id)
        this.showToast('success', 'Cita cancelada exitosamente')
        await this.loadData()
      } catch (error) {
        this.showToast('error', 'Error al cancelar cita')
      }
    },
    
    openRatingModal(appointment) {

      console.log('Opening rating modal for:', appointment)
      this.showToast('info', 'Funcionalidad de calificación en desarrollo')
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('es-ES', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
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