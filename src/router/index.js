import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { 
      title: 'Inicio - Barbería Pro',
      public: true
    }
  },
  {
    path: '/barbers',
    name: 'Barbers',
    component: () => import('../views/BarberList.vue'),
    meta: { 
      title: 'Nuestros Barberos - Barbería Pro',
      public: true
    }
  },
  {
    path: '/barber/:id',
    name: 'BarberProfile',
    component: () => import('../views/BarberProfileView.vue'),
    props: true,
    meta: { 
      title: 'Perfil del Barbero - Barbería Pro',
      requiresValidId: true,
      public: true
    }
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../views/ServicesView.vue'),
    meta: { 
      title: 'Nuestros Servicios - Barbería Pro',
      public: true
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { 
      requiresGuest: true,
      title: 'Iniciar Sesión - Barbería Pro',
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { 
      requiresGuest: true,
      title: 'Registrarse - Barbería Pro' 
    }
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: () => import('../views/ForgotPassword.vue'),
    meta: { 
      requiresGuest: true,
      title: 'Recuperar Contraseña - Barbería Pro' 
    }
  },
  {
    path: '/reset-password/:token',
    name: 'ResetPassword',
    component: () => import('../views/ResetPassword.vue'),
    props: true,
    meta: { 
      requiresGuest: true,
      title: 'Restablecer Contraseña - Barbería Pro' 
    }
  },
  {
    path: '/appointments',
    name: 'ClientAppointments',
    component: () => import('../views/Appointments.vue'),
    meta: { 
      requiresAuth: true, 
      requiresRole: 'client',
      title: 'Mis Citas - Barbería Pro'
    }
  },
  {
    path: '/barber-dashboard',
    name: 'BarberDashboard',
    component: () => import('../views/BarberDashboard.vue'),
    meta: { 
      requiresAuth: true, 
      requiresRole: 'barber',
      title: 'Mi Agenda - Barbería Pro'
    }
  },
  {
    path: '/admin',
    name: 'AdminPanel',
    component: () => import('../views/AdminPanel.vue'),
    meta: { 
      requiresAuth: true, 
      requiresRole: 'admin',
      title: 'Panel de Administración - Barbería Pro'
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { 
      requiresAuth: true,
      title: 'Dashboard - Barbería Pro'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { 
      requiresAuth: true,
      title: 'Mi Perfil - Barbería Pro'
    }
  },
  {
    path: '/unauthorized',
    name: 'Unauthorized',
    component: () => import('../views/errors/Unauthorized.vue'),
    meta: { 
      title: 'Acceso Denegado - Barbería Pro',
      public: true
    }
  },
  {
    path: '/not-found',
    name: 'NotFound',
    component: () => import('../views/errors/NotFound.vue'),
    meta: { 
      title: 'Página No Encontrada - Barbería Pro',
      public: true
    }
  },
  {
    path: '/home',
    redirect: '/'
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/not-found'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

router.beforeEach(async (to, from, next) => {
  console.log('Navegando a:', to.path)
  
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  if (to.meta.requiresValidId && to.params.id) {
    const objectIdPattern = /^[0-9a-fA-F]{24}$/
    if (!objectIdPattern.test(to.params.id)) {
      next('/not-found')
      return
    }
  }
  

  if (to.meta.public === true) {
    next()
    return
  }
  
  const isAuthenticated = store.getters.isAuthenticated
  let user = store.getters.user
  
  if (isAuthenticated && !user) {
    try {
      await store.dispatch('getProfile')
      user = store.getters.user
    } catch (error) {
      console.error('Error cargando perfil')
      store.dispatch('logout')
      next('/login')
      return
    }
  }
  
  if (to.meta.requiresGuest && isAuthenticated) {
    const userRole = store.getters.userRole
    const redirectMap = {
      'client': '/appointments',
      'barber': '/barber-dashboard',
      'admin': '/admin'
    }
    next(redirectMap[userRole] || '/dashboard')
    return
  }
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
    return
  }
  
  if (to.meta.requiresRole && isAuthenticated) {
    const requiredRole = to.meta.requiresRole
    const currentUserRole = store.getters.userRole
    
    if (currentUserRole !== requiredRole) {
      const redirectMap = {
        'client': '/appointments',
        'barber': '/barber-dashboard',
        'admin': '/admin'
      }
      next(redirectMap[currentUserRole] || '/dashboard')
      return
    }
  }
  
  next()
})

export default router