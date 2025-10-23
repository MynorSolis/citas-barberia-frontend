import Swal from 'sweetalert2'

const AlertService = {

  appointmentCreated() {
    return Swal.fire({
      icon: 'success',
      title: '¡Cita Creada!',
      html: `
        <div class="text-gray-700">
          <p class="mb-2">Tu cita ha sido reservada exitosamente.</p>
          <p class="text-sm text-gray-500">Recibirás una confirmación pronto.</p>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#3b82f6',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  appointmentConfirmed() {
    return Swal.fire({
      icon: 'success',
      title: '¡Cita Confirmada!',
      html: `
        <div class="text-gray-700">
          <p class="mb-2">La cita ha sido confirmada exitosamente.</p>
          <p class="text-sm text-gray-500">El cliente recibirá una notificación.</p>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#10b981',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },

  appointmentCompleted() {
    return Swal.fire({
      icon: 'success',
      title: '¡Cita Completada!',
      html: `
        <div class="text-gray-700">
          <p class="mb-2">La cita se ha marcado como completada.</p>
          <p class="text-sm text-gray-500">El cliente podrá calificar el servicio.</p>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#3b82f6',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  confirmCancelAppointment() {
    return Swal.fire({
      icon: 'warning',
      title: '¿Cancelar Cita?',
      html: `
        <div class="text-gray-700">
          <p class="mb-2">¿Estás seguro de que deseas cancelar esta cita?</p>
          <p class="text-sm text-gray-500">Esta acción no se puede deshacer.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'No, mantener',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all',
        cancelButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },

  appointmentCancelled() {
    return Swal.fire({
      icon: 'success',
      title: 'Cita Cancelada',
      html: `
        <div class="text-gray-700">
          <p class="mb-2">La cita ha sido cancelada exitosamente.</p>
          <p class="text-sm text-gray-500">Puedes agendar otra cita cuando lo desees.</p>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#3b82f6',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  error(message = 'Ha ocurrido un error') {
    return Swal.fire({
      icon: 'error',
      title: 'Error',
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#ef4444',
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  success(title, message) {
    return Swal.fire({
      icon: 'success',
      title: title,
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#3b82f6',
      timer: 2500,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  info(title, message) {
    return Swal.fire({
      icon: 'info',
      title: title,
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#3b82f6',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  warning(title, message) {
    return Swal.fire({
      icon: 'warning',
      title: title,
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#f59e0b',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  confirm(title, message, confirmText = 'Confirmar', cancelText = 'Cancelar') {
    return Swal.fire({
      icon: 'question',
      title: title,
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base',
        confirmButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all',
        cancelButton: 'px-6 py-3 rounded-lg font-medium shadow-sm hover:shadow-md transition-all'
      }
    })
  },


  loading(title = 'Procesando...', message = 'Por favor espera') {
    return Swal.fire({
      title: title,
      html: `
        <div class="text-gray-700">
          <p>${message}</p>
        </div>
      `,
      allowOutsideClick: false,
      allowEscapeKey: false,
      allowEnterKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading()
      },
      customClass: {
        popup: 'rounded-xl shadow-2xl',
        title: 'text-2xl font-bold text-gray-900',
        htmlContainer: 'text-base'
      }
    })
  },

  closeLoading() {
    Swal.close()
  }
}

export default AlertService