export function renderNavbar(role, activePage) {
  const items = [
    { label: 'Productos', href: '/productos', page: 'productos', visible: true },
    { label: 'Usuarios', href: '/users', page: 'users', visible: role === 'SUPERADMIN' },
  ]

  return `
    <nav class="app-navbar" aria-label="Navegación principal">
      <div class="app-navbar__brand">
        <span class="app-navbar__title">Panel de gestión</span>
        <span class="app-navbar__role">${role}</span>
      </div>
      <div class="app-navbar__links">
        ${items
          .filter(item => item.visible)
          .map(item => `
            <a class="app-navbar__link ${item.page === activePage ? 'is-active' : ''}" href="${item.href}">${item.label}</a>
          `)
          .join('')}
        <button type="button" class="app-navbar__logout" data-navbar-logout>Cerrar sesión</button>
      </div>
    </nav>
  `
}