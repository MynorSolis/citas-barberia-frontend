import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import VTooltip from 'v-tooltip'
import 'v-tooltip/dist/v-tooltip.css' 


import './style.css'

const app = createApp(App)

app.use(store)
app.use(router)

app.use(Toast, {
  transition: "Vue-Toastification__bounce",
  maxToasts: 20,
  newestOnTop: true,
  position: "top-right",
  timeout: 5000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: "button",
  icon: true,
  rtl: false
})


app.use(VTooltip, {
  defaultPlacement: 'top',
  defaultDelay: { show: 500, hide: 100 },
  defaultOffset: [0, 8],
})

const token = localStorage.getItem('token')
if (token) {
  store.dispatch('getProfile').catch(() => {
    localStorage.removeItem('token')
    store.commit('LOGOUT')
  })
}

app.mount('#app')