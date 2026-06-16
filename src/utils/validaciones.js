// Funciones auxiliares y utilidades

export function validarFormulario(name, price, quantity) {
  return name && !isNaN(price) && !isNaN(quantity) && name.trim() !== '' && price > 0 && quantity >= 0
}

export function validarLogin(email, password) {

  // /^[^\s@]+@[^\s@]+\.[^\s@]+$/ quiere decir que el email debe tener al menos un caracter antes de la arroba, seguido de un dominio con al menos un punto y caracteres después del punto. Esto asegura que el formato del email sea válido.
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) && password.trim() !== ''
}

export function validarRegistro(name, email, password) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return name.trim() !== '' && emailRegex.test(email) && password.trim() !== ''
}