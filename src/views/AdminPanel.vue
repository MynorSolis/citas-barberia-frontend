<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Panel de Administración</h1>
            <p class="mt-1 text-sm text-gray-600">Gestiona usuarios, servicios y citas del sistema</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="flex items-center px-3 py-2 bg-blue-50 rounded-lg">
              <svg class="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
              <span class="text-sm font-medium text-blue-700">Admin Activo</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Tabs de Navegacion -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <nav class="flex space-x-8 px-6" aria-label="Tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            <svg :class="['w-5 h-5 mr-2 inline', activeTab === tab.id ? 'text-blue-600' : 'text-gray-400']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="tab.id === 'users'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
              <path v-else-if="tab.id === 'services'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Contenido -->
      <div class="space-y-6">
        <!-- Contenido de Usuario-->
        <div v-if="activeTab === 'users'" class="space-y-6">

          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-semibold text-gray-900">Gestión de Usuarios</h3>
                <div class="flex items-center space-x-4">
                  <select v-model="roleFilter" class="block w-40 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                    <option value="">Todos los roles</option>
                    <option value="client">Clientes</option>
                    <option value="barber">Barberos</option>
                    <option value="admin">Administradores</option>
                  </select>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                      </svg>
                    </div>
                    <input
                      v-model="userSearchQuery"
                      type="text"
                      class="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Buscar usuario..."
                    >
                  </div>
                </div>
              </div>
            </div>

            <div class="p-6">
              <div v-if="usersLoading" class="flex justify-center py-12">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>

              <div v-else-if="paginatedUsers.length === 0" class="text-center py-12">
                <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-1">
                  {{ users.length === 0 ? 'No hay usuarios registrados' : 'No se encontraron usuarios' }}
                </h3>
                <p class="text-gray-500">{{ users.length === 0 ? 'Los usuarios aparecerán aquí cuando se registren.' : 'Intenta con otros términos de búsqueda.' }}</p>
              </div>

              <div v-else class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                <table class="min-w-full divide-y divide-gray-300">
                  <thead class="bg-gray-50">
                    <tr>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contacto</th>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registro</th>
                      <th scope="col" class="relative px-6 py-3"><span class="sr-only">Acciones</span></th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="userItem in paginatedUsers" :key="userItem._id" class="hover:bg-gray-50">
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                          <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <span class="text-sm font-medium text-gray-700">{{ getUserInitials(userItem.name) }}</span>
                          </div>
                          <div class="ml-4">
                            <div class="text-sm font-medium text-gray-900">{{ userItem.name }}</div>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">{{ userItem.email }}</div>
                        <div class="text-sm text-gray-500">{{ userItem.phone || 'No especificado' }}</div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span :class="[
                          'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                          getRoleBadgeClasses(userItem.role)
                        ]">
                          {{ getRoleDisplayName(userItem.role) }}
                        </span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {{ formatDate(userItem.createdAt) }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div class="flex items-center justify-end space-x-2">
                          <button
                            v-if="userItem.role === 'client'"
                            v-tooltip="'Promover a barbero'"
                            @click="promoteToBarber(userItem._id)"
                            :disabled="promotingUsers.includes(userItem._id)"
                            class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                          >
                            <div v-if="promotingUsers.includes(userItem._id)" class="animate-spin rounded-full h-3 w-3 border-b border-green-700 mr-1"></div>
                            Hacer Barbero
                          </button>

                          <button
                            v-if="userItem.role === 'barber'"
                            v-tooltip="'Quitar rol de barbero'"
                            @click="demoteToClient(userItem._id)"
                            :disabled="promotingUsers.includes(userItem._id)"
                            class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-amber-700 bg-amber-100 hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50"
                          >
                            <div v-if="promotingUsers.includes(userItem._id)" class="animate-spin rounded-full h-3 w-3 border-b border-amber-700 mr-1"></div>
                            Quitar Barbero
                          </button>

                          <button
                            v-if="userItem._id !== user._id && userItem.role !== 'admin'"
                             v-tooltip="'Eliminar usuario'"
                            @click="confirmDeleteUser(userItem)"
                            class="inline-flex items-center p-1.5 border border-transparent rounded-md text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Paginación para Usuarios -->
              <Pagination
                v-if="filteredUsers.length > 0"
                :current-page="usersCurrentPage"
                :total-pages="usersTotalPages"
                :total="filteredUsers.length"
                :per-page="usersPerPage"
                @page-change="handleUsersPageChange"
                class="mt-4"
              />
            </div>
          </div>
        </div>

        <!-- Servicios -->
        <div v-if="activeTab === 'services'" class="space-y-6">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-semibold text-gray-900">Gestión de Servicios</h3>
                <button
                  @click="showServiceModal = true"
                  class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Nuevo Servicio
                </button>
              </div>
            </div>

            <div class="p-6">
              <div v-if="paginatedServices.length === 0" class="text-center py-12">
                <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-1">No hay servicios disponibles</h3>
                <p class="text-gray-500">Comienza creando tu primer servicio.</p>
              </div>

              <div v-else class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                <table class="min-w-full divide-y divide-gray-300">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Servicio</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duración</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                      <th class="relative px-6 py-3"><span class="sr-only">Acciones</span></th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="service in paginatedServices" :key="service._id" class="hover:bg-gray-50">
                      <td class="px-6 py-4">
                        <div>
                          <div class="text-sm font-medium text-gray-900">{{ service.name }}</div>
                          <div class="text-sm text-gray-500">{{ service.description }}</div>
                        </div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {{ service.duration }} min
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        Q{{ service.price }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span :class="[
                          'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                          service.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        ]">
                          {{ service.available ? 'Disponible' : 'No disponible' }}
                        </span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div class="flex items-center justify-end space-x-2">
                          <button
                            v-tooltip="'Editar servicio'"
                            @click="editService(service)"
                            class="text-indigo-600 hover:text-indigo-900"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                          </button>
                          <button
                            v-tooltip="'Eliminar servicio'"
                            @click="deleteService(service._id)"
                            class="text-red-600 hover:text-red-900"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Paginación para Servicios -->
              <Pagination
                v-if="services.length > 0"
                :current-page="servicesCurrentPage"
                :total-pages="servicesTotalPages"
                :total="services.length"
                :per-page="servicesPerPage"
                @page-change="handleServicesPageChange"
                class="mt-4"
              />
            </div>
          </div>
        </div>

        <!-- Citas -->
        <div v-if="activeTab === 'appointments'" class="space-y-6">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h3 class="text-lg font-semibold text-gray-900">Todas las Citas</h3>
            </div>

            <div class="p-6">
              <div v-if="paginatedAppointments.length === 0" class="text-center py-12">
                <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-1">No hay citas registradas</h3>
                <p class="text-gray-500">Las citas aparecerán aquí cuando se hagan reservas.</p>
              </div>

              <div v-else class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                <table class="min-w-full divide-y divide-gray-300">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Barbero</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Servicio</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha & Hora</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                      <th class="relative px-6 py-3"><span class="sr-only">Acciones</span></th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="appointment in paginatedAppointments" :key="appointment._id" class="hover:bg-gray-50">
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {{ appointment.client.name }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {{ appointment.barber.user.name }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">{{ appointment.service.name }}</div>
                        <span class="text-sm text-gray-500">Q{{ appointment.service.price }}</span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">{{ formatDate(appointment.date) }}</div>
                        <div class="text-sm text-gray-500">{{ appointment.startTime }}</div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span :class="[
                          'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                          getStatusBadgeClasses(appointment.status)
                        ]">
                          {{ getStatusText(appointment.status) }}
                        </span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div class="flex items-center justify-end space-x-2">
                          <button
                          v-tooltip="'Ver detalles de la cita'"
                            @click="viewAppointmentDetails(appointment)"
                            class="text-blue-600 hover:text-blue-900"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg> 
                          </button>
                          <button
                          
                            v-if="appointment.status !== 'cancelled' && appointment.status !== 'completed'"
                            v-tooltip="'Cancelar cita'"
                            @click="updateAppointmentStatus(appointment._id, 'cancelled')"
                            class="text-red-600 hover:text-red-900"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Paginación para Citas -->
              <Pagination
                v-if="allAppointments.length > 0"
                :current-page="appointmentsCurrentPage"
                :total-pages="appointmentsTotalPages"
                :total="allAppointments.length"
                :per-page="appointmentsPerPage"
                @page-change="handleAppointmentsPageChange"
                class="mt-4"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de Servicios -->
    <div v-if="showServiceModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            {{ editingService ? 'Editar' : 'Nuevo' }} Servicio
          </h3>
          <button @click="closeServiceModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form @submit.prevent="saveService" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
            <input
              v-model="serviceData.name"
              type="text"
              required
              class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <textarea
              v-model="serviceData.description"
              rows="3"
              class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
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
                class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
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
                class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
            </div>
          </div>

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

          <div class="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeServiceModal"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="isSavingService"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <div v-if="isSavingService" class="animate-spin rounded-full h-4 w-4 border-b border-white mr-2"></div>
              {{ isSavingService ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- modal de confirmación de eliminacion de usuario -->
    <div v-if="userToDelete" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-xl bg-white">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Confirmar Eliminación</h3>
          <button @click="userToDelete = null" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div class="mb-6">
          <div class="flex items-center mb-4">
            <div class="flex-shrink-0">
              <svg class="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-9.5-9.5l19 19"></path>
              </svg>
            </div>
            <div class="ml-3">
              <h3 class="text-lg font-medium text-gray-900">Eliminar Usuario</h3>
            </div>
          </div>
          <p class="text-sm text-gray-500 mb-2">
            ¿Estás seguro de que quieres eliminar al usuario <strong>{{ userToDelete.name }}</strong>?
          </p>
          <p class="text-sm text-red-600">Esta acción no se puede deshacer.</p>
        </div>

        <div class="flex items-center justify-end space-x-3">
          <button
            @click="userToDelete = null"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancelar
          </button>
          <button
            @click="deleteUser(userToDelete._id)"
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Eliminar Usuario
          </button>
        </div>
      </div>
    </div>

    <!-- Detalle cita Modal -->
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
                  <div class="flex items-center space-x-4 text-sm text-gray-600">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      {{ selectedAppointment.client.phone || 'No especificado' }}
                    </span>
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                      {{ selectedAppointment.client.email }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Información del Barbero -->
          <div>
            <h4 class="text-sm font-medium text-gray-900 mb-3">Información del Barbero</h4>
            <div class="bg-gray-50 rounded-lg p-4">
              <div class="flex items-center space-x-3">
                <div class="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-medium text-amber-600">
                    {{ getInitials(selectedAppointment.barber.user.name) }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ selectedAppointment.barber.user.name }}</p>
                  <div class="flex items-center space-x-4 text-sm text-gray-600">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      {{ selectedAppointment.barber.user.phone || 'No especificado' }}
                    </span>
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                      {{ selectedAppointment.barber.user.email }}
                    </span>
                  </div>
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

          <!-- Notas del Cliente -->
          <div v-if="selectedAppointment.notes">
            <h4 class="text-sm font-medium text-gray-900 mb-3">Notas del Cliente</h4>
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="text-sm text-gray-700">{{ selectedAppointment.notes }}</p>
            </div>
          </div>

          <!-- Calificación -->
          <div v-if="selectedAppointment.rating">
            <h4 class="text-sm font-medium text-gray-900 mb-3">Calificación</h4>
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div class="flex items-center space-x-2 mb-2">
                <div class="flex">
                  <svg v-for="star in 5" :key="star" 
                       :class="star <= selectedAppointment.rating ? 'text-amber-400' : 'text-gray-300'" 
                       class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <span class="text-sm font-medium text-gray-700">{{ selectedAppointment.rating }}/5</span>
              </div>
              <p v-if="selectedAppointment.review" class="text-sm text-gray-600 italic">
                "{{ selectedAppointment.review }}"
              </p>
            </div>
          </div>

          <!-- Acciones -->
          <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              @click="selectedAppointment = null"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cerrar
            </button>
            <template v-if="selectedAppointment.status !== 'cancelled' && selectedAppointment.status !== 'completed'">
              <button
                v-if="selectedAppointment.status === 'pending'"
                @click="updateAppointmentStatus(selectedAppointment._id, 'confirmed')"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Confirmar
              </button>
              <button
                v-if="selectedAppointment.status === 'confirmed'"
                @click="updateAppointmentStatus(selectedAppointment._id, 'completed')"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Completar
              </button>
              <button
                @click="updateAppointmentStatus(selectedAppointment._id, 'cancelled')"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                Cancelar
              </button>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ServiceService from '../services/services'
import AppointmentService from '../services/appointments'
import UserService from '../services/users'
import Pagination from '../components/common/Pagination.vue'
import AlertService from '../utils/alertService'

export default {
  name: 'AdminPanel',
  components: {
    Pagination
  },
  data() {
    return {
      activeTab: 'users',
      tabs: [
        { id: 'users', name: 'Usuarios' },
        { id: 'services', name: 'Servicios' },
        { id: 'appointments', name: 'Todas las Citas' }
      ],
      users: [],
      services: [],
      allAppointments: [],
      usersLoading: false,
      isSavingService: false,
      showServiceModal: false,
      editingService: null,
      promotingUsers: [],
      userToDelete: null,
      userSearchQuery: '',
      roleFilter: '',
      selectedAppointment: null,
      serviceData: {
        name: '',
        description: '',
        duration: 30,
        price: 0,
        available: true
      },
      
      // paginación para Usuarios
      usersCurrentPage: 1,
      usersPerPage: 10,
      
      // paginación para Servicios
      servicesCurrentPage: 1,
      servicesPerPage: 10,
      
      // paginación para Citas
      appointmentsCurrentPage: 1,
      appointmentsPerPage: 10
    }
  },
  computed: {
    ...mapGetters(['user']),
    
    
    filteredUsers() {
      let filtered = this.users
      
      if (this.roleFilter) {
        filtered = filtered.filter(user => user.role === this.roleFilter)
      }
      
      if (this.userSearchQuery) {
        const query = this.userSearchQuery.toLowerCase()
        filtered = filtered.filter(user => 
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          (user.phone && user.phone.includes(query))
        )
      }
      
      return filtered
    },
    
    usersTotalPages() {
      return Math.ceil(this.filteredUsers.length / this.usersPerPage)
    },
    
    paginatedUsers() {
      const startIndex = (this.usersCurrentPage - 1) * this.usersPerPage
      const endIndex = startIndex + this.usersPerPage
      return this.filteredUsers.slice(startIndex, endIndex)
    },
    
    
    servicesTotalPages() {
      return Math.ceil(this.services.length / this.servicesPerPage)
    },
    
    paginatedServices() {
      const startIndex = (this.servicesCurrentPage - 1) * this.servicesPerPage
      const endIndex = startIndex + this.servicesPerPage
      return this.services.slice(startIndex, endIndex)
    },
    
    
    appointmentsTotalPages() {
      return Math.ceil(this.allAppointments.length / this.appointmentsPerPage)
    },
    
    paginatedAppointments() {
      const startIndex = (this.appointmentsCurrentPage - 1) * this.appointmentsPerPage
      const endIndex = startIndex + this.appointmentsPerPage
      return this.allAppointments.slice(startIndex, endIndex)
    }
  },
  watch: {
    activeTab() {
      
      this.usersCurrentPage = 1
      this.servicesCurrentPage = 1
      this.appointmentsCurrentPage = 1
    },
    
    roleFilter() {
      this.usersCurrentPage = 1
    },
    
    userSearchQuery() {
      this.usersCurrentPage = 1
    }
  },
  async mounted() {
    await this.loadData()
  },
  methods: {
    async loadData() {
      await Promise.all([
        this.loadUsers(),
        this.loadServices(),
        this.loadAppointments()
      ])
    },
    
    async loadUsers() {
      this.usersLoading = true
      try {
        const response = await UserService.getAll()
        this.users = response.data
      } catch (error) {
        console.error('Error loading users:', error)
        await AlertService.error('Error al cargar usuarios') 
      } finally {
        this.usersLoading = false
      }
    },
    
async loadServices() {
  try {
    const response = await ServiceService.getAll();
    
    this.services = response.data;
    
  } catch (error) {
    console.error('Error loading services:', error);
    await AlertService.error('Error al cargar servicios');
  }
},
    
    async loadAppointments() {
      try {
        const response = await AppointmentService.getAll()
        this.allAppointments = response.data
      } catch (error) {
        console.error('Error loading appointments:', error)
        this.showToast('error', 'Error al cargar citas')
      }
    },
    
   
    handleUsersPageChange(page) {
      this.usersCurrentPage = page
    },
    
    handleServicesPageChange(page) {
      this.servicesCurrentPage = page
    },
    
    handleAppointmentsPageChange(page) {
      this.appointmentsCurrentPage = page
    },
    
    async promoteToBarber(userId) {
      const result = await AlertService.confirm(
        'Cambiar Rol a Barbero',
        '¿Estás seguro de que quieres cambiar el rol de este usuario a barbero?',
        'Sí, cambiar',
        'Cancelar'
      )
      
      if (result.isConfirmed) {
        this.promotingUsers.push(userId)
        try {
          await UserService.updateRole(userId, 'barber')
          await AlertService.success('Usuario Promovido', 'El usuario ahora es barbero')
          await this.loadUsers()
        } catch (error) {
          const errorMessage = error.response?.data?.message || 'Error al promover usuario'
          await AlertService.error(errorMessage)
        } finally {
          this.promotingUsers = this.promotingUsers.filter(id => id !== userId)
        }
      }
    },
    
    async demoteToClient(userId) {
      const result = await AlertService.confirm(
        'Cambiar Rol a Cliente',
        '¿Estás seguro de que quieres quitar el rol de barbero a este usuario?',
        'Sí, cambiar',
        'Cancelar'
      )
      
      if (result.isConfirmed) {
        this.promotingUsers.push(userId)
        try {
          await UserService.updateRole(userId, 'client')
          await AlertService.success('Usuario Actualizado', 'El usuario ahora es cliente')
          await this.loadUsers()
        } catch (error) {
          const errorMessage = error.response?.data?.message || error.message || 'Error al demover usuario'
          await AlertService.error(errorMessage)
        } finally {
          this.promotingUsers = this.promotingUsers.filter(id => id !== userId)
        }
      }
    },
    
    confirmDeleteUser(user) {
      this.userToDelete = user
    },
    
    async deleteUser(userId) {
      try {
        await UserService.delete(userId)
        this.userToDelete = null
        await AlertService.success('Usuario Eliminado', 'El usuario ha sido eliminado del sistema')
        await this.loadUsers()
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Error al eliminar usuario'
        await AlertService.error(errorMessage)
      }
    },
    
    getUserInitials(name) {
      if (!name) return 'U'
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },
    
    getInitials(name) {
      if (!name) return 'C'
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },
    
    getRoleBadgeClasses(role) {
      const colorMap = {
        'admin': 'bg-red-100 text-red-800',
        'barber': 'bg-amber-100 text-amber-800',
        'client': 'bg-blue-100 text-blue-800'
      }
      return colorMap[role] || 'bg-gray-100 text-gray-800'
    },
    
    getRoleDisplayName(role) {
      const nameMap = {
        'admin': 'Administrador',
        'barber': 'Barbero',
        'client': 'Cliente'
      }
      return nameMap[role] || role
    },
    
    formatDate(date) {
      if (!date) return 'No especificada'
      return new Date(date).toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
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
    
    closeServiceModal() {
      this.showServiceModal = false
      this.editingService = null
      this.serviceData = {
        name: '',
        description: '',
        duration: 30,
        price: 0,
        available: true
      }
    },
    
    editService(service) {
      this.editingService = service
      this.serviceData = { ...service }
      this.showServiceModal = true
    },
    
    async saveService() {
      this.isSavingService = true
      try {
        if (this.editingService) {
          await ServiceService.update(this.editingService._id, this.serviceData)
          await AlertService.success('Servicio Actualizado', 'Los cambios se guardaron correctamente')
        } else {
          await ServiceService.create(this.serviceData)
          await AlertService.success('Servicio Creado', 'El nuevo servicio está disponible')
        }
        this.closeServiceModal()
        await this.loadServices()
      } catch (error) {
        await AlertService.error('Error al guardar servicio')
      } finally {
        this.isSavingService = false
      }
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
          const errorMessage = error.response?.data?.message || error.message || 'Error al eliminar servicio'
          await AlertService.error(errorMessage)
        }
      }
    },
    
    viewAppointmentDetails(appointment) {
      this.selectedAppointment = appointment
    },
    
    async updateAppointmentStatus(id, status) {
      const result = await AlertService.confirm(
        '¿Actualizar Estado?',
        'Se cambiará el estado de esta cita.',
        'Sí, actualizar',
        'Cancelar'
      )
      
      if (result.isConfirmed) {
        try {
          await AppointmentService.update(id, { status })
          await AlertService.success('Estado Actualizado', 'El estado de la cita se ha actualizado correctamente')
          await this.loadAppointments()
          this.selectedAppointment = null
        } catch (error) {
          const errorMessage = error.response?.data?.message || error.message || 'Error al actualizar cita'
          await AlertService.error(errorMessage)
        }
      }
    },
    
    calculateEndTime(appointment) {
      const startTime = appointment.startTime
      const duration = appointment.service.duration
      
      const [hours, minutes] = startTime.split(':').map(Number)
      const startDate = new Date(0, 0, 0, hours, minutes)
      const endDate = new Date(startDate.getTime() + duration * 60000)
      
      return endDate.toTimeString().substring(0, 5)
    },

    showToast(type, message) {
      if (this.$toast) {
        this.$toast[type](message)
      } else {
        console.log(`${type.toUpperCase()}: ${message}`)
      }
    }
  }
}
</script>