import { createStore } from 'vuex'
import AuthService from '../services/auth'

const store = createStore({
  state: {
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token')
  },
  mutations: {
    SET_TOKEN(state, token) {
      state.token = token
      state.isAuthenticated = !!token
      if (token) {
        localStorage.setItem('token', token)
      } else {
        localStorage.removeItem('token')
      }
    },
    SET_USER(state, user) {
      state.user = user
    },
    LOGOUT(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
    },
    UPDATE_USER(state, userData) {
      if (state.user) {
        state.user = { ...state.user, ...userData }
      }
    }
  },
  actions: {
    async login({ commit }, credentials) {
      try {
        const response = await AuthService.login(credentials)
        commit('SET_TOKEN', response.data.token)
        commit('SET_USER', response.data)
        return response
      } catch (error) {
        commit('LOGOUT')
        throw error
      }
    },
    async register({ commit }, userData) {
      try {
        const response = await AuthService.register(userData)
        commit('SET_TOKEN', response.data.token)
        commit('SET_USER', response.data)
        return response
      } catch (error) {
        commit('LOGOUT')
        throw error
      }
    },
    async getProfile({ commit, state }) {
      if (!state.token) {
        commit('LOGOUT')
        return
      }
      
      try {
        const response = await AuthService.getProfile()
        commit('SET_USER', response.data)
        return response
      } catch (error) {
        commit('LOGOUT')
        throw error
      }
    },
    async updateProfile({ commit }, userData) {
      const response = await AuthService.updateProfile(userData)
      commit('UPDATE_USER', response.data)
      return response
    },
    

    async changePassword(context, passwordData) {
      const response = await AuthService.changePassword(passwordData)
      return response
    },
    
    logout({ commit }) {
      commit('LOGOUT')
    }
  },
  getters: {
    isAuthenticated: state => state.isAuthenticated && !!state.token,
    user: state => state.user,
    token: state => state.token,
    userRole: state => state.user ? state.user.role : null,
    isAdmin: state => state.user && state.user.role === 'admin',
    isBarber: state => state.user && state.user.role === 'barber',
    isClient: state => state.user && state.user.role === 'client'
  }
})

export default store