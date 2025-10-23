<template>
  <nav class="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="flex items-center space-x-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
              </svg>
              <span>Barbería Pro</span>
            </router-link>
          </div>
          
          <!-- Menú de navegación -->
          <div class="hidden md:ml-8 md:flex md:space-x-8">
            <router-link to="/" 
                         class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                         :class="isActiveRoute('/') 
                           ? 'border-blue-500 text-blue-600' 
                           : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              Inicio
            </router-link>
            
            <router-link to="/barbers" 
                         class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                         :class="isActiveRoute('/barbers') 
                           ? 'border-blue-500 text-blue-600' 
                           : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              Barberos
            </router-link>
            
            <router-link to="/services" 
                         class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                         :class="isActiveRoute('/services') 
                           ? 'border-blue-500 text-blue-600' 
                           : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
              </svg>
              Servicios
            </router-link>
            

            <template v-if="isAuthenticated">
              <!-- CLIENTE -->
              <router-link v-if="isClient" to="/appointments" 
                           class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                           :class="isActiveRoute('/appointments') 
                             ? 'border-blue-500 text-blue-600' 
                             : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                Mis Citas
              </router-link>
              
              <!-- BARBERO -->
              <router-link v-if="isBarber" to="/barber-dashboard" 
                           class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                           :class="isActiveRoute('/barber-dashboard') 
                             ? 'border-blue-500 text-blue-600' 
                             : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-4 0H3m2 0h6M7 3h10M7 11h2m0 0V9m0 2v2m2-2h2m0 0V9m0 2v2"></path>
                </svg>
                Mi Agenda
              </router-link>
              
              <!-- ADMIN -->
              <router-link v-if="isAdmin" to="/admin" 
                           class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                           :class="isActiveRoute('/admin') 
                             ? 'border-blue-500 text-blue-600' 
                             : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                Panel Admin
              </router-link>
              
              <!-- Dashboard general -->
              <router-link to="/dashboard" 
                           class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200"
                           :class="isActiveRoute('/dashboard') 
                             ? 'border-blue-500 text-blue-600' 
                             : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
                Dashboard
              </router-link>
            </template>
          </div>
        </div>
        
        <!-- Menú de usuario -->
        <div class="hidden md:ml-6 md:flex md:items-center md:space-x-4">
          <template v-if="!isAuthenticated">
            <router-link to="/login" 
                         class="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
              </svg>
              Iniciar Sesión
            </router-link>
            <router-link to="/register" 
                         class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-sm hover:shadow-md">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
              Registrarse
            </router-link>
          </template>
          
          <!-- Dropdown de usuario autenticado -->
          <template v-else>
            <div class="relative" @click="showUserMenu = !showUserMenu" v-click-outside="closeUserMenu">
              <button class="flex items-center space-x-3 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:bg-gray-50 border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md" 
                      :class="showUserMenu ? 'bg-gray-50 border-gray-300 shadow-md' : ''" 
                      aria-expanded="false">
                <div class="relative">
                  <img v-if="user && user.avatar" 
                       :src="user.avatar" 
                       class="h-8 w-8 rounded-full object-cover ring-2 ring-gray-200" 
                       :alt="user.name">
                  <div v-else class="h-8 w-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center ring-2 ring-gray-200">
                    <span class="text-white text-sm font-semibold">{{ userInitials }}</span>
                  </div>
                  <div class="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-400 border-2 border-white rounded-full"></div>
                </div>
                
                <div class="hidden lg:flex lg:flex-col lg:items-start lg:min-w-0">
                  <span class="text-sm font-semibold text-gray-900 truncate max-w-32">{{ user ? user.name : 'Usuario' }}</span>
                  <div class="flex items-center space-x-1">
                    <span class="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-medium">{{ userRoleDisplay }}</span>
                  </div>
                </div>
                
                <svg class="h-4 w-4 text-gray-400 transition-transform duration-200" 
                     :class="showUserMenu ? 'rotate-180' : ''" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <!-- Dropdown menu -->
              <transition enter-active-class="transition ease-out duration-200" 
                          enter-from-class="transform opacity-0 scale-95" 
                          enter-to-class="transform opacity-100 scale-100" 
                          leave-active-class="transition ease-in duration-75" 
                          leave-from-class="transform opacity-100 scale-100" 
                          leave-to-class="transform opacity-0 scale-95">
                <div v-show="showUserMenu" class="origin-top-right absolute right-0 mt-2 w-64 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-200">
                  <div class="py-2">
                    <!-- Header del dropdown -->
                    <div class="px-4 py-3 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                      <div class="flex items-center space-x-3">
                        <div class="relative">
                          <img v-if="user && user.avatar" 
                               :src="user.avatar" 
                               class="h-10 w-10 rounded-full object-cover" 
                               :alt="user.name">
                          <div v-else class="h-10 w-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                            <span class="text-white text-sm font-semibold">{{ userInitials }}</span>
                          </div>
                          <div class="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-400 border-2 border-white rounded-full"></div>
                        </div>
                        <div class="flex-1 min-w-0">
                          <p class="text-sm font-semibold text-gray-900 truncate">{{ user ? user.name : 'Usuario' }}</p>
                          <p class="text-sm text-gray-500 truncate">{{ user ? user.email : '' }}</p>
                          <div class="mt-1">
                            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path v-if="isAdmin" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                <path v-else-if="isBarber" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6V4m0 0H9m3 0h3M9 11v-1a2 2 0 112 0v1m3 0V9a2 2 0 10-2 0v2M9 11h6"></path>
                                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                              </svg>
                              {{ userRoleDisplay }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Opciones del menú por rol -->
                    <div class="py-1">
                      <!-- Acceso rápido específico por rol -->
                      <router-link v-if="isClient" to="/appointments" 
                                   class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-900 transition-colors duration-200" 
                                   @click="showUserMenu = false">
                        <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Mis Citas</div>
                          <div class="text-xs text-gray-500">Gestionar reservas</div>
                        </div>
                      </router-link>
                      
                      <router-link v-if="isBarber" to="/barber-dashboard" 
                                   class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-900 transition-colors duration-200" 
                                   @click="showUserMenu = false">
                        <div class="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-4 0H3m2 0h6M7 3h10M7 11h2m0 0V9m0 2v2m2-2h2m0 0V9m0 2v2"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Mi Agenda</div>
                          <div class="text-xs text-gray-500">Citas y horarios</div>
                        </div>
                      </router-link>
                      
                      <router-link v-if="isAdmin" to="/admin" 
                                   class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-900 transition-colors duration-200" 
                                   @click="showUserMenu = false">
                        <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Panel Admin</div>
                          <div class="text-xs text-gray-500">Gestión completa</div>
                        </div>
                      </router-link>

                      <!-- Perfil -->
                      <router-link to="/profile" 
                                   class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200" 
                                   @click="showUserMenu = false">
                        <div class="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Mi Perfil</div>
                          <div class="text-xs text-gray-500">Configurar cuenta</div>
                        </div>
                      </router-link>
                      
                      <router-link to="/dashboard" 
                                   class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-900 transition-colors duration-200" 
                                   @click="showUserMenu = false">
                        <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Dashboard</div>
                          <div class="text-xs text-gray-500">Vista general</div>
                        </div>
                      </router-link>

                      <!-- Divisor -->
                      <div class="border-t border-gray-100 my-1"></div>
                      
                      <button @click="handleLogout" 
                              class="flex w-full items-center px-4 py-3 text-sm text-red-700 hover:bg-red-50 hover:text-red-900 transition-colors duration-200">
                        <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                          </svg>
                        </div>
                        <div>
                          <div class="font-medium">Cerrar Sesión</div>
                          <div class="text-xs text-gray-500">Salir del sistema</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </template>
        </div>
        
        <!-- Menú móvil button-->
        <div class="md:hidden flex items-center">
          <button @click="showMobileMenu = !showMobileMenu" 
                  class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors">
            <span class="sr-only">Abrir menú principal</span>
            <svg v-if="!showMobileMenu" class="block h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
            <svg v-else class="block h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Menú móvil -->
    <transition enter-active-class="transition ease-out duration-200" 
                enter-from-class="transform opacity-0 scale-95" 
                enter-to-class="transform opacity-100 scale-100" 
                leave-active-class="transition ease-in duration-100" 
                leave-from-class="transform opacity-100 scale-100" 
                leave-to-class="transform opacity-0 scale-95">
      <div v-show="showMobileMenu" class="md:hidden border-t border-gray-200 bg-white shadow-lg">
        <div class="pt-2 pb-3 space-y-1">
          <!-- Enlaces móvil -->
          <router-link to="/" 
                       class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                       :class="isActiveRoute('/') 
                         ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                         : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                       @click="showMobileMenu = false">
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            Inicio
          </router-link>
          
          <router-link to="/barbers" 
                       class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                       :class="isActiveRoute('/barbers') 
                         ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                         : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                       @click="showMobileMenu = false">
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
            Barberos
          </router-link>
          
          <router-link to="/services" 
                       class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                       :class="isActiveRoute('/services') 
                         ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                         : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                       @click="showMobileMenu = false">
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2H9m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4M7 7h10"></path>
            </svg>
            Servicios
          </router-link>
          
          <template v-if="isAuthenticated">
            <router-link v-if="isClient" to="/appointments" 
                         class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                         :class="isActiveRoute('/appointments') 
                           ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                           : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                         @click="showMobileMenu = false">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              Mis Citas
            </router-link>
            
            <router-link v-if="isBarber" to="/barber-dashboard" 
                         class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                         :class="isActiveRoute('/barber-dashboard') 
                           ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                           : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                         @click="showMobileMenu = false">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-4 0H3m2 0h6M7 3h10M7 11h2m0 0V9m0 2v2m2-2h2m0 0V9m0 2v2"></path>
              </svg>
              Mi Agenda
            </router-link>
            
            <router-link v-if="isAdmin" to="/admin" 
                         class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                         :class="isActiveRoute('/admin') 
                           ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                           : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                         @click="showMobileMenu = false">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              Panel Admin
            </router-link>
            
            <router-link to="/dashboard" 
                         class="flex items-center px-3 py-3 text-base font-medium transition-colors duration-200"
                         :class="isActiveRoute('/dashboard') 
                           ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' 
                           : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'"
                         @click="showMobileMenu = false">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
              Dashboard
            </router-link>
          </template>
        </div>
        
        <!-- Sección de usuario móvil -->
        <div class="pt-4 pb-3 border-t border-gray-200 bg-gray-50">
          <template v-if="!isAuthenticated">
            <div class="flex flex-col space-y-2 px-3">
              <router-link to="/login" 
                           class="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" 
                           @click="showMobileMenu = false">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
                </svg>
                Iniciar Sesión
              </router-link>
              <router-link to="/register" 
                           class="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors" 
                           @click="showMobileMenu = false">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                </svg>
                Registrarse
              </router-link>
            </div>
          </template>
          
          <template v-else>
            <div class="flex items-center px-4 mb-3">
              <div class="flex-shrink-0">
                <img v-if="user && user.avatar" 
                     :src="user.avatar" 
                     class="h-10 w-10 rounded-full object-cover" 
                     :alt="user.name">
                <div v-else class="h-10 w-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-medium">{{ userInitials }}</span>
                </div>
              </div>
              <div class="ml-3 flex-1">
                <div class="text-base font-semibold text-gray-800">{{ user ? user.name : 'Usuario' }}</div>
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-gray-500">{{ user ? user.email : '' }}</span>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {{ userRoleDisplay }}
                  </span>
                </div>
              </div>
            </div>
            
            <div class="space-y-1 px-3">
              <router-link to="/profile" 
                           class="flex items-center px-4 py-3 text-base font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors" 
                           @click="showMobileMenu = false">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
                Mi Perfil
              </router-link>
              
              <button @click="handleLogout" 
                      class="flex w-full items-center px-4 py-3 text-base font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                </svg>
                Cerrar Sesión
              </button>
            </div>
          </template>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Navbar',
  data() {
    return {
      showUserMenu: false,
      showMobileMenu: false
    }
  },
  computed: {
    ...mapGetters([
      'isAuthenticated', 
      'user', 
      'userRole',
      'isAdmin', 
      'isBarber', 
      'isClient'
    ]),
    userInitials() {
      if (!this.user || !this.user.name) return 'U'
      return this.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },
    userRoleDisplay() {
      const roleMap = {
        'admin': 'Admin',
        'barber': 'Barbero',
        'client': 'Cliente'
      }
      return roleMap[this.userRole] || this.userRole
    }
  },
  methods: {
    ...mapActions(['logout']),
    
    isActiveRoute(path) {
      if (path === '/') {
        return this.$route.path === '/'
      }
      return this.$route.path.startsWith(path)
    },
    
    handleLogout() {
      this.logout()
      this.showUserMenu = false
      this.showMobileMenu = false
      this.$router.push('/')
    },
    
    closeUserMenu() {
      this.showUserMenu = false
    }
  },
  directives: {
    'click-outside': {
      mounted(el, binding) {
        el.clickOutsideEvent = function(event) {
          if (!(el === event.target || el.contains(event.target))) {
            binding.value()
          }
        }
        document.addEventListener('click', el.clickOutsideEvent)
      },
      unmounted(el) {
        document.removeEventListener('click', el.clickOutsideEvent)
      }
    }
  }
}
</script>