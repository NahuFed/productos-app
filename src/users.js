import { ensureAuthenticated } from './utils/authGuard.js'
import { logout } from './api/authApi.js'
import { renderNavbar } from './ui/navbar.js'
import { getUsers } from './api/usersApi.js'
import { setUsers, renderUsers, setUsersPermissions, inicializarUsersListeners } from './ui/usersUI.js'

async function inicializarApp() {
  try {
    const body = document.body

    if (body) {
      body.classList.add('auth-checking')
    }

    const session = await ensureAuthenticated()

    if (!session) {
      return
    }

    const role = session?.user?.role || 'USER'

    if (role !== 'SUPERADMIN') {
      window.location.replace('/401')
      return
    }

    const app = document.getElementById('app')
    if (app) {
      app.insertAdjacentHTML('afterbegin', renderNavbar(role, 'users'))
      const logoutButton = app.querySelector('[data-navbar-logout]')
      if (logoutButton) {
        logoutButton.addEventListener('click', logout)
      }
    }

    setUsersPermissions(role)

    const users = await getUsers()
    setUsers(users)
    renderUsers()
    inicializarUsersListeners()

    if (body) {
      body.classList.remove('auth-checking')
    }
  } catch (error) {
    console.error('Error al inicializar la vista de usuarios:', error)
    const body = document.body
    if (body) {
      body.classList.remove('auth-checking')
    }
  }
}

inicializarApp()