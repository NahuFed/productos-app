import { login } from '../api/authApi.js'
import { validarLogin } from '../utils/validaciones.js'

export function inicializarLogin() {
    const loginForm = document.getElementById('login-form')
    const registerBtn = document.getElementById('register-btn')

    if (!loginForm) return

    loginForm.addEventListener('submit', loginHandler)

    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            window.location.href = '/register'
        })
    }
}

async function loginHandler(event) {
    event.preventDefault()

    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    if (!validarLogin(email, password)) {
        alert('Por favor, ingresa un email válido y una contraseña no vacía.')
        return
    }

    const result = await login(email, password)

    if (result) {        
        window.location.href = '/productos'
    } else {
        alert('Error al iniciar sesión. Verifica tus credenciales.')
    }
}