import { deleteUser, getUserById, getUsers, postUser, updateUser } from '../api/usersApi.js'

let users = []
let canManageUsers = false

const usersTable = document.getElementById('users')
const userForm = document.getElementById('user-form')
const userBtn = document.getElementById('btn-user')
const editingUserId = document.getElementById('editing-user-id')
const usersHeaderRow = document.querySelector('table thead tr')

export function setUsers(data) {
  users = data
}

export function setUsersPermissions(role) {
  canManageUsers = role === 'SUPERADMIN'

  if (userForm) {
    userForm.hidden = !canManageUsers
  }

  renderHeader()
}

function renderHeader() {
  if (!usersHeaderRow) return

  usersHeaderRow.innerHTML = canManageUsers
    ? `
      <th>Email</th>
      <th>Rol</th>
      <th>Acciones</th>
    `
    : `
      <th>Email</th>
      <th>Rol</th>
    `
}

export function renderUsers() {
  if (!usersTable) return

  usersTable.innerHTML = ''
  renderHeader()

  users.forEach(user => {
    const row = document.createElement('tr')
    row.innerHTML = `
      <td>${user.email}</td>
      <td>${user.role}</td>
      ${canManageUsers ? `
        <td>
          <button type="button" class="edit-btn" data-id="${user.id}" data-action="edit">Editar</button>
          <button type="button" class="delete-btn" data-id="${user.id}" data-action="delete">Eliminar</button>
        </td>
      ` : ''}
    `
    usersTable.appendChild(row)
  })
}

export async function handleUserSubmit(event) {
  if (!canManageUsers) return

  event.preventDefault()

  const email = document.getElementById('user-email').value
  const password = document.getElementById('user-password').value
  const role = document.getElementById('user-role').value
  const id = editingUserId ? editingUserId.value : ''

  const payload = { email, password, role }

  if (id) {
    await updateUser(parseInt(id), payload)
  } else {
    await postUser(payload)
  }

  resetForm()
  await refreshUsers()
}

async function refreshUsers() {
  users = await getUsers()
  renderUsers()
}

function resetForm() {
  if (!userForm) return
  userForm.reset()
  if (editingUserId) editingUserId.value = ''
  if (userBtn) userBtn.textContent = 'Crear usuario'
}

export async function handleUsersTableClick(event) {
  if (!canManageUsers) return

  const button = event.target.closest('button')
  if (!button) return

  const id = parseInt(button.getAttribute('data-id'))
  const action = button.getAttribute('data-action')

  if (action === 'delete') {
    if (confirm('¿Eliminar este usuario?')) {
      await deleteUser(id)
      await refreshUsers()
    }
    return
  }

  if (action === 'edit') {
    const user = await getUserById(id)
    if (!user) return

    document.getElementById('user-email').value = user.email
    document.getElementById('user-role').value = user.role
    document.getElementById('user-password').value = ''
    if (editingUserId) editingUserId.value = id
    if (userBtn) userBtn.textContent = 'Guardar cambios'
  }
}

export function inicializarUsersListeners() {
  if (!canManageUsers) return

  if (userForm) {
    userForm.addEventListener('submit', handleUserSubmit)
  }

  if (usersTable) {
    usersTable.addEventListener('click', handleUsersTableClick)
  }
}