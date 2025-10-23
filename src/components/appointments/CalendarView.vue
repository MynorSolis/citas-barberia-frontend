<template>
  <div class="calendar-view">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">{{ currentMonth }} {{ currentYear }}</h4>
      <div class="d-flex gap-2">
        <button class="btn btn-outline-secondary btn-sm" @click="prevMonth">
          <i class="bi bi-chevron-left"></i>
        </button>
        <button class="btn btn-outline-secondary btn-sm" @click="today">
          Hoy
        </button>
        <button class="btn btn-outline-secondary btn-sm" @click="nextMonth">
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>

    <div class="calendar">
      <div class="calendar-header">
        <div v-for="day in weekDays" :key="day" class="calendar-header-day">
          {{ day }}
        </div>
      </div>

      <div class="calendar-body">
        <div v-for="(week, weekIndex) in weeks" :key="weekIndex" class="calendar-week">
          <div
            v-for="day in week"
            :key="day.date.toString()"
            :class="['calendar-day', {
              'current-month': day.isCurrentMonth,
              'today': day.isToday,
              'selected': isSelected(day.date),
              'has-appointments': hasAppointments(day.date)
            }]"
            @click="selectDate(day.date)"
          >
            <div class="day-number">{{ day.date.getDate() }}</div>
            <div v-if="hasAppointments(day.date)" class="appointments-indicator">
              <span class="badge bg-primary">{{ getAppointmentsCount(day.date) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedDate" class="mt-4">
      <h5>Citas para {{ formatSelectedDate }}</h5>
      <div v-if="getAppointmentsForDate(selectedDate).length === 0" class="alert alert-info">
        No hay citas programadas para este día.
      </div>
      <div v-else>
        <div v-for="appointment in getAppointmentsForDate(selectedDate)" :key="appointment._id" 
             class="card mb-2">
          <div class="card-body p-3">
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <h6 class="mb-1">{{ appointment.startTime }} - {{ calculateEndTime(appointment) }}</h6>
                <p class="mb-0 text-muted small">
                  {{ appointment.client.name }} • {{ appointment.service.name }}
                </p>
              </div>
              <span :class="`badge bg-${getStatusBadge(appointment.status)}`">
                {{ getStatusText(appointment.status) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalendarView',
  props: {
    appointments: {
      type: Array,
      default: () => []
    },
    initialDate: {
      type: Date,
      default: () => new Date()
    }
  },
  data() {
    return {
      currentDate: new Date(this.initialDate),
      selectedDate: null,
      weekDays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
    }
  },
  computed: {
    currentMonth() {
      return this.currentDate.toLocaleDateString('es-ES', { month: 'long' })
    },
    currentYear() {
      return this.currentDate.getFullYear()
    },
    formatSelectedDate() {
      if (!this.selectedDate) return ''
      return this.selectedDate.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    weeks() {
      const year = this.currentDate.getFullYear()
      const month = this.currentDate.getMonth()
      
      const firstDay = new Date(year, month, 1)
      const lastDay = new Date(year, month + 1, 0)
      
      const firstDayOfWeek = firstDay.getDay()
      
      const lastDayOfWeek = lastDay.getDay()
      
      const prevMonthDays = firstDayOfWeek
      
      const nextMonthDays = 6 - lastDayOfWeek
      
      const totalDays = prevMonthDays + lastDay.getDate() + nextMonthDays
      
      const weeks = []
      let week = []
      
      for (let i = 1 - prevMonthDays; i <= totalDays - prevMonthDays; i++) {
        const date = new Date(year, month, i)
        const isCurrentMonth = date.getMonth() === month
        const isToday = this.isToday(date)
        
        week.push({
          date,
          isCurrentMonth,
          isToday
        })
        
        if (week.length === 7) {
          weeks.push(week)
          week = []
        }
      }
      
      return weeks
    }
  },
  methods: {
    isToday(date) {
      const today = new Date()
      return date.getDate() === today.getDate() &&
             date.getMonth() === today.getMonth() &&
             date.getFullYear() === today.getFullYear()
    },
    isSelected(date) {
      if (!this.selectedDate) return false
      return date.getDate() === this.selectedDate.getDate() &&
             date.getMonth() === this.selectedDate.getMonth() &&
             date.getFullYear() === this.selectedDate.getFullYear()
    },
    hasAppointments(date) {
      return this.getAppointmentsForDate(date).length > 0
    },
    getAppointmentsCount(date) {
      return this.getAppointmentsForDate(date).length
    },
    getAppointmentsForDate(date) {
      return this.appointments.filter(appointment => {
        const appointmentDate = new Date(appointment.date)
        return appointmentDate.getDate() === date.getDate() &&
               appointmentDate.getMonth() === date.getMonth() &&
               appointmentDate.getFullYear() === date.getFullYear()
      })
    },
    selectDate(date) {
      if (date.getMonth() !== this.currentDate.getMonth()) {
        this.currentDate = new Date(date.getFullYear(), date.getMonth(), 1)
      }
      this.selectedDate = date
      this.$emit('date-selected', date)
    },
    prevMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1)
    },
    nextMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1)
    },
    today() {
      this.currentDate = new Date()
      this.selectedDate = new Date()
    },
    calculateEndTime(appointment) {
      const startTime = appointment.startTime
      const duration = appointment.service.duration
      
      const [hours, minutes] = startTime.split(':').map(Number)
      const startDate = new Date(0, 0, 0, hours, minutes)
      const endDate = new Date(startDate.getTime() + duration * 60000)
      
      return endDate.toTimeString().substring(0, 5)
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
    getStatusBadge(status) {
      const badgeMap = {
        'pending': 'warning',
        'confirmed': 'success',
        'completed': 'info',
        'cancelled': 'danger'
      }
      return badgeMap[status] || 'secondary'
    }
  },
  mounted() {
    this.selectedDate = new Date(this.initialDate)
  }
}
</script>

<style scoped>
.calendar {
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  overflow: hidden;
}

.calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
}

.calendar-header-day {
  padding: 0.75rem;
  text-align: center;
  font-weight: 500;
  color: #6c757d;
}

.calendar-body {
  display: flex;
  flex-direction: column;
}

.calendar-week {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid #dee2e6;
}

.calendar-week:last-child {
  border-bottom: none;
}

.calendar-day {
  min-height: 80px;
  padding: 0.5rem;
  border-right: 1px solid #dee2e6;
  cursor: pointer;
  transition: background-color 0.2s;
}

.calendar-day:last-child {
  border-right: none;
}

.calendar-day:hover {
  background-color: #f8f9fa;
}

.calendar-day.current-month {
  background-color: #ffffff;
}

.calendar-day:not(.current-month) {
  background-color: #f8f9fa;
  color: #6c757d;
}

.calendar-day.today {
  background-color: #e7f5ff;
  font-weight: bold;
}

.calendar-day.selected {
  background-color: #007bff;
  color: white;
}

.calendar-day.selected .day-number {
  color: white;
}

.day-number {
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.appointments-indicator {
  display: flex;
  justify-content: center;
}

.badge {
  font-size: 0.7rem;
}
</style>