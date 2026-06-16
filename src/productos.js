// Importar los módulos por responsabilidad
import { getProductos, getCategorias } from './api/productosApi.js'
import { logout } from './api/authApi.js'
import { setProductos, renderProductos, llenarCategorias, inicializarListeners, setProductPermissions } from './ui/productosUI.js'
import { ensureAuthenticated } from './utils/authGuard.js'
import { renderNavbar } from './ui/navbar.js'

// Función principal para inicializar la aplicación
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

    const userRole = session?.user?.role || 'USER'
    setProductPermissions(userRole)

    const app = document.getElementById('app')
    if (app) {
      app.insertAdjacentHTML('afterbegin', renderNavbar(userRole, 'productos'))
      const logoutButton = app.querySelector('[data-navbar-logout]')
      if (logoutButton) {
        logoutButton.addEventListener('click', logout)
      }
    }

    if (body) {
      body.classList.remove('auth-checking')
    }

    if (userRole === 'ADMIN' || userRole === 'SUPERADMIN') {
      // Cargar categorías en el formulario solo para quien puede editar productos
      const categorias = await getCategorias()
      llenarCategorias(categorias)
    }

    // Cargar y mostrar productos
    const productos = await getProductos()
    setProductos(productos)
    renderProductos()

    // Configurar listeners de eventos
    inicializarListeners()
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error)

    const body = document.body

    if (body) {
      body.classList.remove('auth-checking')
    }
  }
}

// Ejecutar al cargar la página
inicializarApp()