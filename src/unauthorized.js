import { redirectToLogin } from './utils/authGuard.js'

const countdownElement = document.getElementById('redirect-countdown')
const loginButton = document.getElementById('go-login-now')

let remainingSeconds = 5
let redirectTimer = null

function updateCountdown() {
  if (countdownElement) {
    countdownElement.textContent = String(remainingSeconds)
  }
}

function goToLogin() {
  if (redirectTimer) {
    clearInterval(redirectTimer)
  }

  redirectToLogin()
}

updateCountdown()

if (loginButton) {
  loginButton.addEventListener('click', goToLogin)
}

redirectTimer = window.setInterval(() => {
  remainingSeconds -= 1
  updateCountdown()

  if (remainingSeconds <= 0) {
    goToLogin()
  }
}, 1000)