<template>
  <div class="card h-100">
    <div class="card-body text-center">
      <div class="mb-3">
        <img v-if="barber.user.avatar" :src="barber.user.avatar" class="rounded-circle" width="100" height="100">
        <div v-else class="bg-secondary rounded-circle d-inline-flex align-items-center justify-content-center" 
             style="width: 100px; height: 100px;">
          <span class="text-white fs-3">{{ barberInitials }}</span>
        </div>
      </div>
      
      <h5 class="card-title">{{ barber.user.name }}</h5>
      <p class="card-text text-muted">{{ barber.specialty }}</p>
      
      <div class="mb-3">
        <span v-if="barber.rating" class="text-warning">
          <i v-for="star in 5" :key="star" 
             :class="star <= Math.round(barber.rating) ? 'bi bi-star-fill' : 'bi bi-star'"></i>
        </span>
        <span v-else class="text-muted">Sin calificaciones</span>
        <small class="text-muted ms-1" v-if="barber.rating">
          ({{ barber.rating }}/5 • {{ barber.ratingsCount }} reviews)
        </small>
      </div>
      
      <p class="card-text">{{ barber.description }}</p>
      
      <div class="mb-3">
        <h6 class="text-muted">Experiencia</h6>
        <p class="mb-0">{{ barber.experience }} años</p>
      </div>
      
      <button class="btn btn-primary" @click="$emit('book', barber)">
        <i class="bi bi-calendar-plus me-1"></i>Reservar Cita
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BarberCard',
  props: {
    barber: {
      type: Object,
      required: true
    }
  },
  computed: {
    barberInitials() {
      if (!this.barber.user.name) return 'B'
      return this.barber.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    }
  },
  emits: ['book']
}
</script>

<style scoped>
.card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}
</style>