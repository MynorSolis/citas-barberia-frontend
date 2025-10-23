<template>
  <div class="d-flex justify-content-center align-items-center" :style="containerStyle">
    <div class="spinner-border" :class="spinnerClass" role="status">
      <span class="visually-hidden">Cargando...</span>
    </div>
    <span v-if="text" class="ms-2">{{ text }}</span>
  </div>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    size: {
      type: String,
      default: 'md',
      validator: value => ['sm', 'md', 'lg'].includes(value)
    },
    text: {
      type: String,
      default: ''
    },
    center: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    spinnerClass() {
      const sizeMap = {
        sm: 'spinner-border-sm',
        md: '',
        lg: 'spinner-border-lg'
      }
      return sizeMap[this.size]
    },
    containerStyle() {
      return this.center ? {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)'
      } : {}
    }
  }
}
</script>

<style scoped>
.spinner-border-lg {
  width: 3rem;
  height: 3rem;
}
</style>