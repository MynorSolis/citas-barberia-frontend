<template>
  <div class="card h-100 service-card">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <h5 class="card-title mb-0">{{ service.name }}</h5>
        <span v-if="!service.available" class="badge bg-secondary">No disponible</span>
      </div>
      
      <p class="card-text text-muted mb-3">{{ service.description }}</p>
      
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <span class="text-primary fw-bold h5 mb-0">Q{{ service.price }}</span>
          <small class="text-muted d-block">{{ service.duration }} minutos</small>
        </div>
        
        <div v-if="service.popular" class="badge bg-warning text-dark">
          <i class="bi bi-star-fill me-1"></i>Popular
        </div>
      </div>
      
      <div class="d-grid gap-2">
        <button 
          class="btn btn-primary" 
          :disabled="!service.available"
          @click="$emit('select', service)"
        >
          <i class="bi bi-calendar-plus me-2"></i>
          {{ service.available ? 'Reservar Ahora' : 'No Disponible' }}
        </button>
        
        <button 
          v-if="showDetailsButton"
          class="btn btn-outline-secondary"
          @click="$emit('details', service)"
        >
          <i class="bi bi-info-circle me-2"></i>Ver Detalles
        </button>
      </div>
    </div>
    
    <div v-if="showAdminControls" class="card-footer bg-transparent">
      <div class="d-flex gap-2">
        <button class="btn btn-sm btn-outline-warning" @click="$emit('edit', service)">
          <i class="bi bi-pencil"></i> Editar
        </button>
        <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', service)">
          <i class="bi bi-trash"></i> Eliminar
        </button>
        <button 
          class="btn btn-sm" 
          :class="service.available ? 'btn-outline-secondary' : 'btn-outline-success'"
          @click="$emit('toggle', service)"
        >
          <i class="bi" :class="service.available ? 'bi-eye-slash' : 'bi-eye'"></i>
          {{ service.available ? 'Ocultar' : 'Mostrar' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServiceCard',
  props: {
    service: {
      type: Object,
      required: true
    },
    showDetailsButton: {
      type: Boolean,
      default: false
    },
    showAdminControls: {
      type: Boolean,
      default: false
    }
  },
  emits: ['select', 'details', 'edit', 'delete', 'toggle']
}
</script>

<style scoped>
.service-card {
  transition: transform 0.2s, box-shadow 0.2s;
  border: none;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}

.service-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.card-body {
  padding: 1.5rem;
}

.card-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.125);
}

.btn:disabled {
  cursor: not-allowed;
}
</style>