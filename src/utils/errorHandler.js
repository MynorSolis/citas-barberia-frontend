export const handleApiError = (error, toast) => {
  console.error('API Error:', error)
  

  const showToast = (type, message) => {
    if (toast && typeof toast[type] === 'function') {
      toast[type](message)
    } else {
      console.log(`${type.toUpperCase()}: ${message}`)
    }
  }
  
  if (error.response) {

    const status = error.response.status
    const message = error.response.data?.message || error.response.data?.error || 'Error del servidor'
    
    switch (status) {
      case 400:
        showToast('error', `Error de validación: ${message}`)
        break
      case 401:
        showToast('error', 'No autorizado. Por favor inicia sesión nuevamente.')
        break
      case 403:
        showToast('error', 'No tienes permisos para realizar esta acción.')
        break
      case 404:
        showToast('error', 'Recurso no encontrado.')
        break
      case 422:
        showToast('error', `Error de validación: ${message}`)
        break
      case 500:
        showToast('error', 'Error interno del servidor. Intenta nuevamente.')
        break
      default:
        showToast('error', `Error: ${message}`)
    }
  } else if (error.request) {

    showToast('error', 'No se pudo conectar con el servidor. Verifica tu conexión.')
  } else {

    showToast('error', error.message || 'Error de configuración. Intenta nuevamente.')
  }
}

export const isNetworkError = (error) => {
  return error.code === 'NETWORK_ERROR' || 
         error.code === 'ECONNREFUSED' ||
         error.message === 'Network Error' ||
         !error.response
}


export const getErrorMessage = (error, defaultMessage = 'Ha ocurrido un error') => {
  if (!error) return defaultMessage
  

  return error.response?.data?.message || 
         error.response?.data?.error || 
         error.message || 
         defaultMessage
}


export const safeToast = (toast, type, message) => {
  if (toast && typeof toast[type] === 'function') {
    toast[type](message)
  } else {
    console.log(`${type.toUpperCase()}: ${message}`)
  }
}