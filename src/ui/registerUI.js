import { register } from '../api/authApi.js'
import { validarRegistro } from '../utils/validaciones.js'

export function inicializarRegistro() {
  const registerForm = document.getElementById('register-form')
  const loginBtn = document.getElementById('login-btn')

  if (!registerForm) return

  registerForm.addEventListener('submit', registerHandler)

  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      window.location.href = '/login'
    })
  }
}

async function registerHandler(event) {
  event.preventDefault()

  const name = document.getElementById('name').value
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  if (!validarRegistro(name, email, password)) {
    alert('Completa nombre, email válido y contraseña.')
    return
  }

  const result = await register(email, password)

  if (result) {
    alert('Registro exitoso. Ya puedes iniciar sesión.')
    window.location.href = '/login'
  } else {
    alert('No se pudo completar el registro. Verifica los datos e intenta otra vez.')
  }
}